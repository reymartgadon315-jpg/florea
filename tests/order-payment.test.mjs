import test from 'node:test';
import assert from 'node:assert/strict';
import { canVerifyPayment } from '../netlify/functions/order.mjs';

test('payment verification is available only when an order is ready for pickup', () => {
    assert.equal(canVerifyPayment({ status: 'ready' }), true);
    for (const status of ['new', 'preparing', 'completed', 'cancelled']) {
        assert.equal(canVerifyPayment({ status }), false);
    }
});
