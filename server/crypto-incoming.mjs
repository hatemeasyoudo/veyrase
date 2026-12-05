// Values in this module are public receiving addresses. No wallet credentials are used.
export const cryptoWallets = {
  ethereum: '0x824Ff13Aff963EA0e59bA9aCa2630d75CC1F095e',
  solana: 'AHnBvBbs3pCDkZyfzVMLdheDyaCRs8ACDBvCATerdpvW'
};
const ethToken = '0xdac17f958d2ee523a2206206994597c13d831ec7';
const solMint = 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB';
// Standard associated token account derived from the owner and the Tether mint.
const solAccount = 'd7kDo8VQtZQq9Xi3JppPFBAgcpK5LF91brbeBtWTkeX';
const memoProgram = 'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr';
const solEndpoint = 'https://solana-rpc.publicnode.com';

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error('Blockchain data unavailable');
  return response.json();
}
async function rpc(url, method, params) {
  const data = await request(url, {method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({jsonrpc:'2.0', id:1, method, params})});
  if (data.error || data.result == null) throw new Error('Blockchain data unavailable');
  return data.result;
}
function amountInCents(units) {
  const cents = Number(units / 10000n);
  return units > 0n && units % 10000n === 0n && Number.isSafeInteger(cents) ? cents : 0;
}
async function ethereum() {
  const wallet = cryptoWallets.ethereum.toLowerCase();
  const url = 'https://eth.blockscout.com/api/v2/addresses/' + wallet + '/token-transfers?type=ERC-20&filter=to&token=' + ethToken;
  const page = await request(url);
  if (!Array.isArray(page.items)) throw new Error('Invalid transfer list');
  if (!page.items.length) return [];
  const tip = await rpc('https://ethereum-rpc.publicnode.com', 'eth_getBlockByNumber', ['finalized',false]);
  if (!tip.number) throw new Error('Missing finalized block');
  return page.items.filter(row => row.token?.address_hash?.toLowerCase() === ethToken &&
    row.to?.hash?.toLowerCase() === wallet && row.from?.hash?.toLowerCase() !== wallet &&
    Number.isInteger(row.block_number) && BigInt(row.block_number) <= BigInt(tip.number) &&
    /^0x[0-9a-f]{64}$/i.test(row.transaction_hash) && /^\d+$/.test(row.total?.value) &&
    Number.isFinite(Date.parse(row.timestamp))).map(row => ({
      network:'ethereum', tx:row.transaction_hash.toLowerCase(), at:row.timestamp,
      cents:amountInCents(BigInt(row.total.value)), memo:null
    })).filter(row => row.cents);
}
function readMemo(ix) {
  if (typeof ix.parsed === 'string') return ix.parsed;
  if (!ix.data || ix.data.length > 40) return '';
  const digits = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let n = 0n;
  for (const c of ix.data) {
    const i = digits.indexOf(c);
    if (i < 0) return '';
    n = n * 58n + BigInt(i);
  }
  const hex = n.toString(16);
  return Buffer.from(hex.padStart(Math.ceil(hex.length/2)*2, '0'), 'hex').toString('utf8');
}
export function solTransfer(data, signature) {
  if (!data?.meta || data.meta.err !== null || !data.blockTime || data.transaction.signatures[0] !== signature) return null;
  const message = data.transaction.message;
  const index = message.accountKeys.findIndex(key => key.pubkey === solAccount);
  if (index < 0 || !Array.isArray(data.meta.preTokenBalances) || !Array.isArray(data.meta.postTokenBalances)) return null;
  const before = data.meta.preTokenBalances.find(x => x.accountIndex === index);
  const after = data.meta.postTokenBalances.find(x => x.accountIndex === index);
  const matches = entry => entry?.owner === cryptoWallets.solana && entry.mint === solMint && entry.uiTokenAmount.decimals === 6;
  if (!matches(after) || (before && !matches(before))) return null;
  const credit = BigInt(after.uiTokenAmount.amount) - BigInt(before?.uiTokenAmount.amount ?? 0);
  const balance = entries => entries.filter(matches).reduce((sum,row) => sum + BigInt(row.uiTokenAmount.amount),0n);
  if (balance(data.meta.postTokenBalances)-balance(data.meta.preTokenBalances) !== credit) return null;
  const cents = amountInCents(credit);
  if (!cents) return null;
  const memos = message.instructions.filter(ix => ix.programId === memoProgram);
  const direct = message.instructions.some(ix => {
    const info = ix.parsed?.info;
    if (ix.programId !== 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' ||
        !['transfer','transferChecked'].includes(ix.parsed?.type) || info?.destination !== solAccount ||
        !info.source || info.source === solAccount) return false;
    return String(info.amount ?? info.tokenAmount?.amount) === String(BigInt(cents) * 10000n);
  });
  const memo = direct && memos.length === 1 ? readMemo(memos[0]) : null;
  return {network:'solana', tx:signature, at:new Date(data.blockTime*1000).toISOString(), cents,
    memo:/^V-[A-F0-9]{12}$/.test(memo || '') ? memo : null};
}
async function solana() {
  const signatures = await rpc(solEndpoint,'getSignaturesForAddress',[solAccount,{commitment:'finalized',limit:12}]);
  const transfers = [];
  for (let i=0; i<signatures.length; i+=4) {
    const batch = await Promise.all(signatures.slice(i,i+4).filter(x=>!x.err).map(async ({signature}) => {
      const data = await rpc(solEndpoint,'getTransaction',[signature,{encoding:'jsonParsed',commitment:'finalized',maxSupportedTransactionVersion:0}]);
      return solTransfer(data, signature);
    }));
    transfers.push(...batch.filter(Boolean));
  }
  return transfers;
}

// Short per-instance cache avoids repeating public RPC calls on every page change.
// No order data is cached or sent to the explorers.
let cache;
async function incoming() {
  if (cache && cache.until > Date.now()) return cache.promise;
  const promise = Promise.allSettled([ethereum(),solana()]).then(results => ({
    transfers: results.flatMap(result => result.status === 'fulfilled' ? result.value : []),
    unavailable: ['Ethereum','Solana'].filter((_,i) => results[i].status === 'rejected')
  }));
  cache = {until:Date.now()+45000, promise};
  return promise;
}
export async function reconcile(db, read = incoming) {
  const {transfers, unavailable} = await read();
  const matches = {};
  if (transfers.length) {
    const {rows} = await db.query(`WITH transfers AS (
      SELECT * FROM jsonb_to_recordset($1::jsonb) AS t(network text, tx text, at timestamptz, cents integer, memo text)
    ) SELECT o.id, t.network, t.tx, t.at, t.memo,
        (o.shipping->'cryptoQuote'->'wallets'->>'solana'=$2 AND
         (o.payment_reported_at IS NULL OR o.payment_payer_reference=t.tx)) AS confirmable, COUNT(*) OVER (PARTITION BY t.network,t.tx)::int AS candidates
      FROM transfers t JOIN veyrase.orders o ON o.currency='USD' AND o.status='pending' AND o.shipping IS NOT NULL
      AND (o.payment_reported_at IS NULL OR o.shipping->>'cryptoNetwork'=t.network)
      AND o.created_at<=t.at AND COALESCE((o.shipping->'cryptoQuote'->>'issuedAt')::timestamptz,o.created_at)<=t.at
      AND (t.memo IS NULL OR t.memo=o.id)
      AND o.subtotal+COALESCE((o.shipping->>'deliveryFee')::integer,0)=t.cents
      WHERE NOT EXISTS (SELECT 1 FROM veyrase.orders used WHERE lower(used.payment_transaction_id)=lower(t.tx))
      ORDER BY t.at DESC`, [JSON.stringify(transfers.filter(t=>t.cents<=2147483647)), cryptoWallets.solana]);
    for (const r of rows) (matches[r.id] ??= []).push({network:r.network,tx:r.tx,at:r.at,
      memo:r.memo===r.id, canConfirm:r.memo===r.id && r.network==='solana' && r.confirmable === true, candidates:r.candidates});
  }
  return {matches,unavailable};
}

// An admin may confirm a finalized deposit with a single click when the order
// reference was included in the transfer itself. Recheck the quote and order
// under the UPDATE lock. An amount-only suggestion never enters this path.
export async function confirmMemo(db, id, tx, read = incoming) {
  if (typeof tx !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(tx)) return false;
  const {transfers} = await read();
  const payment = transfers.find(t => t.network === 'solana' && t.tx === tx && t.memo === id);
  if (!payment) return false;
  try {
    const changed = await db.query(`UPDATE veyrase.orders SET status='paid', paid_at=now(),
      payment_transaction_id=$2, payment_payer_reference=$2,
      shipping=jsonb_set(shipping,'{cryptoNetwork}','"solana"'::jsonb)
      WHERE id=$1 AND currency='USD' AND status='pending' AND shipping->'cryptoQuote' IS NOT NULL
      AND shipping->'cryptoQuote'->'wallets'->>'solana'=$3
      AND (payment_reported_at IS NULL OR (shipping->>'cryptoNetwork'='solana' AND payment_payer_reference=$2))
      AND (shipping->'cryptoQuote'->>'issuedAt')::timestamptz <= $4 AND created_at <= $4
      AND subtotal+COALESCE((shipping->>'deliveryFee')::integer,0)=$5
      AND NOT EXISTS (SELECT 1 FROM veyrase.orders used WHERE lower(used.payment_transaction_id)=lower($2))`,
      [id,tx,cryptoWallets.solana,payment.at,payment.cents]);
    return changed.rowCount === 1;
  } catch (error) {
    if (error.code==='23505' && error.constraint==='orders_payment_transaction') return false;
    throw error;
  }
}
