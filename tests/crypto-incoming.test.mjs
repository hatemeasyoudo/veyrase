import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {confirmMemo,cryptoWallets,reconcile,solTransfer} from '../server/crypto-incoming.mjs';

test('USDT checks distinguish amount-only matches from a finalized memo payment', async () => {
  const db=new PGlite();
  try {
    for (const name of ['schema','checkout']) await db.exec(await readFile(new URL('../supabase/'+name+'.sql',import.meta.url),'utf8'));
    const ids=['V-000000000001','V-000000000002'];
    const issuedAt='2026-12-04T13:00:00Z';
    const shipping={deliveryFee:1500,cryptoQuote:{amount:'50',wallets:cryptoWallets,issuedAt}};
    for (const id of ids) await db.query(`INSERT INTO veyrase.orders
      (id,request_id,name,email,sku,size_id,qty,subtotal,currency,created_at,shipping)
      VALUES ($1,$1,'Test','test@example.com','B','20',1,3500,'USD',$2,$3::jsonb)`,[id,issuedAt,JSON.stringify(shipping)]);
    const signature='A'.repeat(88);
    const ata='d7kDo8VQtZQq9Xi3JppPFBAgcpK5LF91brbeBtWTkeX';
    const base={accountIndex:0,owner:cryptoWallets.solana,mint:'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB'};
    const transaction={blockTime:Date.parse(issuedAt)/1000+100,meta:{err:null,preTokenBalances:[{...base,uiTokenAmount:{decimals:6,amount:'876'}}],
      postTokenBalances:[{...base,uiTokenAmount:{decimals:6,amount:'50000876'}}]},
      transaction:{signatures:[signature],message:{accountKeys:[{pubkey:ata}],instructions:[
        {programId:'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',parsed:{type:'transfer',info:{source:'payer',destination:ata,amount:'50000000'}}}]}}};
    const read=async()=>({transfers:[solTransfer(transaction,signature)],unavailable:[]});
    assert.equal((await reconcile(db,read)).matches[ids[0]][0].candidates,2);
    assert.equal(await confirmMemo(db,ids[0],signature,read),false);
    transaction.transaction.message.instructions.push({programId:'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr',parsed:ids[0]});
    assert.equal((await reconcile(db,read)).matches[ids[0]][0].canConfirm,true);
    assert.equal(await confirmMemo(db,ids[1],signature,read),false);
    assert.equal(await confirmMemo(db,ids[0],signature,read),true);
    assert.equal(await confirmMemo(db,ids[0],signature,read),false);
    assert.deepEqual((await reconcile(db,read)).matches,{});
    transaction.meta.postTokenBalances[0].mint='another-token';
    assert.equal(solTransfer(transaction,signature),null);
  } finally {await db.close();}
});
