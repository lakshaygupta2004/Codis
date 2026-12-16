const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createReviewHandler } = require("../src/controllers/ai.controller");

async function invoke(handler, body) {
    const result = {};
    const res = {
        status(value) { result.status = value; return this; },
        send(value) { result.body = value; return this; },
    };
    await handler({ body }, res);
    return result;
}

test("invalid or oversized code never calls the AI provider", async () => {
    let calls = 0;
    const handler = createReviewHandler(async () => { calls++; });
    for (const body of [undefined, {}, { code: 1 }, { code: " " }, { code: "x".repeat(50001) }]) {
        assert.equal((await invoke(handler, body)).status, 400);
    }
    assert.equal(calls, 0);
});

test("valid review preserves the existing plaintext response", async () => {
    const handler = createReviewHandler(async code => "Review of " + code);
    assert.deepEqual(await invoke(handler, { code: "const x=1;" }), { status: 200, body: "Review of const x=1;" });
});

test("provider failure returns bounded safe error, without leaking its details", async () => {
    const handler = createReviewHandler(async () => { throw new Error("private provider detail"); });
    assert.deepEqual(await invoke(handler, { code: "x" }), { status: 502, body: "The AI service is temporarily unavailable." });
    const missingConfig = createReviewHandler(async () => { throw Object.assign(new Error("secret"), { code: "AI_NOT_CONFIGURED" }); });
    assert.equal((await invoke(missingConfig, { code: "x" })).status, 503);
});
