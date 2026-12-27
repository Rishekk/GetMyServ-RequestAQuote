import test from 'node:test';
import assert from 'node:assert/strict';

const url = 'http://127.0.0.1:3000/api/requests';
const post = body => fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});

test('creates a request, lists it and filters by category', async () => {
  const response = await post({title:'Sample office move', category:'Moving', budget:'850.25',city:'Dubai'});
  assert.equal(response.status,201);
  const created = await response.json();
  assert.equal(created.quoteCount,0);
  assert.equal(created.budget,'850.25');
  for (const suffix of ['', '?category=Moving']) {
    const list = await fetch(url + suffix);
    assert.equal(list.status,200);
    assert.ok((await list.json()).some(row => row.id === created.id));
  }
  const other = await fetch(url+'?category=Cleaning');
  assert.equal(other.status,200);
  assert.ok((await other.json()).every(row => row.category === 'Cleaning'));
});
test('reports errors for invalid fields', async () => {
  const response = await post({});
  assert.equal(response.status,422);
  assert.equal(Object.keys((await response.json()).errors).length,4);
});
test('rejects an unknown category filter', async () => {
  const response = await fetch(url+'?category=Unknown');
  assert.equal(response.status,400);
});
