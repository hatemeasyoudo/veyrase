import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {serveStore} from '../server/store.mjs';

test('Belarus order receipt is private, retryable, and reported for manual reconciliation', async () => {
  const db = new PGlite();
  try {
    for (const migration of ['schema','checkout','pricing','erip-receipts']) {
      await db.exec(await readFile(new URL('../supabase/'+migration+'.sql',import.meta.url),'utf8'));
    }
    const origin = 'https://veyrase.store';
    const password = 'test-password-only-at-least-20';
    const admin = { Authorization:'Basic ' + btoa('admin:'+password) };
    const call = (path, options) => serveStore(new Request(origin+path, options), {database:()=>db,adminPassword:password});
    const post = (path, payload) => call(path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',DNT:'1'},body:JSON.stringify(payload)});
    const key = crypto.randomUUID();
    const order = await post('/api/orders',{requestId:key,firstName:'Иван',lastName:'Петров',phone:'+375291234567',
      email:'test@example.com',contactPlatform:'telegram',contactHandle:'client',pickupCity:'Минск',pickupAddress:'ул. Пример, 1',
      market:'BY',country:'Belarus',currency:'BYN',quotedTotal:21000,items:[{sku:'BRC-CROSS-001',sizeId:'20',qty:2}]});
    assert.equal(order.status,201);
    const {reference,total} = await order.json();
    assert.equal(total,21000);
    const headers = {'Content-Type':'application/pdf','X-Order-Key':key,'X-Order-Reference':reference,Origin:origin};
    const pdf = '%PDF-1.7\nreceipt fixture\n%%EOF';
    const upload = (h={}, body=pdf) => call('/api/orders/receipt',{method:'POST',headers:{...headers,...h},body});
    assert.equal((await upload({'X-Order-Key':crypto.randomUUID()})).status,404);
    assert.equal((await upload({Origin:'https://other.example'})).status,403);
    assert.equal((await upload({},'not a pdf')).status,415);
    assert.equal((await upload({},new Uint8Array(3145729))).status,413);
    assert.equal((await post('/api/orders/payment',{requestId:key,reference})).status,200);
    const result = await upload();
    assert.equal(result.status,200);
    assert.equal((await result.json()).paymentStatus,'reported');
    assert.equal((await upload({},pdf+'retry')).status,200);
    const url = '/api/admin/receipts/'+reference;
    assert.equal((await call(url)).status,401);
    const file = await call(url,{headers:admin});
    assert.equal(file.status,200);
    assert.equal(file.headers.get('Content-Type'),'application/pdf');
    assert.equal(await file.text(),pdf);
    const status = await (await post('/api/orders/payment',{reference,requestId:key})).json();
    assert.equal(status.eripReceipt,true);
    assert.equal(status.paymentStatus,'reported');
    const list = await (await call('/api/admin/orders',{headers:admin})).json();
    assert.equal(list.rows[0].shipping.eripReceipt,true);
    assert.equal(list.rows[0].shipping.carrier,'europochta');
    assert.equal(list.rows[0].shipping.city,'Минск');
    assert.equal(list.rows[0].shipping.pickupAddress,'ул. Пример, 1');
    assert.equal(list.rows[0].status,'pending');
    await db.query("UPDATE veyrase.orders SET currency='RUB' WHERE id=$1",[reference]);
    assert.equal((await upload()).status,404);
  } finally {await db.close();}
});
