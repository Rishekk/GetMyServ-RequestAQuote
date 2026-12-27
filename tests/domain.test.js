import test from 'node:test';
import assert from 'node:assert/strict';
import {validateRequest, presentRequest} from '../api/domain.js';

const valid = {title:'  Service AC ', category:'Maintenance', city:' Dubai ', budget:'105.50'};
test('trims text and preserves decimal money', () => {
  assert.deepEqual(validateRequest(valid), {data:{...valid,title:'Service AC',city:'Dubai'},errors:{}});
});
test('rejects empty, oversized and unsupported fields', () => {
  const {errors} = validateRequest({title:' ',city:'x'.repeat(81),category:'Invalid',budget:10});
  assert.deepEqual(Object.keys(errors).sort(), ['category','city','title']);
});
test('enforces amount precision and range', () => {
  for (const budget of [0,-1,'1.001','1e9','10000000000',true,null,[]]) {
    assert.ok(validateRequest({...valid,budget}).errors.budget);
  }
  for (const budget of ['0.01','9999999999.99']) assert.deepEqual(validateRequest({...valid,budget}).errors,{});
});
test('returns actual relation counts including zero', () => {
  for (const quotes of [0,3]) {
    assert.deepEqual(presentRequest({id:2,budget:'10.25',_count:{quotes}}),{id:2,budget:'10.25',quoteCount:quotes});
  }
});
