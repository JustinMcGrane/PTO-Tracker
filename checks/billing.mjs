import { test } from "node:test";
import assert from "node:assert/strict";
import { billingOrigin, billingKey, acceptsEvent, canSync, subscriptionCheckout } from "../src/lib/billing-guard.ts";

const params = { mode: "subscription", customer: "cus", line_items: [{price:"p", quantity:1}],
  success_url:"https://example.invalid/success", cancel_url:"https://example.invalid/cancel" };

function mock(status, history = []) {
  const calls = [];
  const stripe = {
    customers: {create: async (_body, options) => { calls.push(options); return {id:"cus"}; }},
    subscriptions: {list: async () => ({data: status ? [{status}] : []})},
    checkout: {sessions: {
      list: async () => ({data:history}),
      create: async (request, opts) => {
        calls.push(opts);
        return {...request, status:"open", id:"new", url:"https://example.invalid/session"};
      },
      expire: async id => calls.push({expire:id}),
    }},
  };
  return {calls, stripe};
}
test("preview rejects live keys and events and requires explicit sandbox setup", t => {
  const saved = {...process.env};
  t.after(() => {process.env = saved;});
  process.env.VERCEL_ENV = "preview";
  process.env.VERCEL_URL = "example-preview.vercel.app";
  process.env.STRIPE_SECRET_KEY = "sk_live_fixture";
  process.env.STRIPE_WEBHOOK_SECRET = "fixture";
  delete process.env.ISOLATED_BILLING_SANDBOX;
  assert.throws(billingKey);
  process.env.ISOLATED_BILLING_SANDBOX = "true";
  assert.throws(billingKey);
  process.env.STRIPE_SECRET_KEY = "sk_test_fixture";
  assert.equal(acceptsEvent(true), false);
  assert.equal(acceptsEvent(false), true);
  assert.equal(billingOrigin("https://example.com"),"https://example-preview.vercel.app");
  delete process.env.VERCEL_URL;
  assert.throws(() => billingOrigin("https://example.com"));
});
for (const status of ["active","past_due","trialing","paused","unpaid"]) {
  test("no new checkout while "+status, async () => {
    const {stripe,calls} = mock(status);
    assert.equal(await subscriptionCheckout(stripe,"owner",params),null);
    assert.equal(calls.length,0);
  });
}
test("a retry reuses the open session and keeps customer and checkout keys stable",async () => {
  const {stripe,calls} = mock("incomplete");
  const first = {...params, customer:undefined, customer_email:"test@example.invalid"};
  const session = await subscriptionCheckout(stripe,"owner",first);
  await subscriptionCheckout(stripe,"owner",first);
  assert.deepEqual(calls.slice(0,2),calls.slice(2));
  assert.ok(calls[0].idempotencyKey && calls[1].idempotencyKey);
  assert.equal(session.customer,"cus");
  assert.equal(session.customer_email,undefined);
  const retry = mock("incomplete",[session]);
  assert.equal(await subscriptionCheckout(retry.stripe,"owner",params),session);
  assert.equal(await subscriptionCheckout(retry.stripe,"other",params),null);
  assert.equal(retry.calls.length,0);
  await subscriptionCheckout(retry.stripe,"owner",{...params,line_items:[{price:"different"}]});
  assert.deepEqual(retry.calls[0],{expire:"new"});
});
test("a failed lookup never starts another checkout",async () => {
  const {stripe,calls}=mock();
  stripe.subscriptions.list = async () => { throw new Error("offline"); };
  await assert.rejects(subscriptionCheckout(stripe,"owner",params),/offline/);
  assert.equal(calls.length,0);
});
test("unfinished and stale events cannot replace current access", () => {
  assert.equal(canSync(null,"trialing","failed","incomplete"),false);
  assert.equal(canSync("sub","active","old","canceled"),false);
  assert.equal(canSync("sub","active","old","incomplete_expired"),false);
  assert.equal(canSync("sub","active","sub","canceled"),true);
  assert.equal(canSync("old","canceled","new","active"),true);
  assert.equal(canSync("sub","active","sub","active"),true);
});

test("production rejects sandbox events", t => {
  const saved = {...process.env};
  t.after(() => { process.env = saved; });
  process.env.VERCEL_ENV = "production";
  assert.equal(acceptsEvent(false), false);
  assert.equal(acceptsEvent(true), true);
});
test("ambiguous open sessions and partial history block a new checkout", async () => {
  const {stripe,calls} = mock();
  const open = {status:"open",mode:"subscription"};
  for (const page of [{data:[],has_more:true},{data:[open,open]}]) {
    stripe.checkout.sessions.list = async () => page;
    assert.equal(await subscriptionCheckout(stripe,"owner",params),null);
  }
  assert.deepEqual(calls,[]);
});
test("concurrent identical requests use one Stripe idempotency key", async () => {
  const {stripe,calls} = mock();
  await Promise.all([1,2].map(() => subscriptionCheckout(stripe,"owner",params)));
  assert.equal(calls.length,2);
  assert.ok(calls[0].idempotencyKey);
  assert.equal(calls[0].idempotencyKey,calls[1].idempotencyKey);
});
