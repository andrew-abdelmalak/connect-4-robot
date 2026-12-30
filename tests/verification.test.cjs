const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const game = fs.readFileSync(path.join(__dirname, "../site/game.js"), "utf8");
const section = (from, to) => game.slice(game.indexOf(from), game.indexOf(to, game.indexOf(from)));

async function turn(line, frame) {
  const ard = { waiters: [], t: 0, lines: [], move: { col: 3 } };
  const captures = [];
  const { verify, wake } = vm.runInNewContext(
    section("const ANALYSIS_INTERVAL", "const TIMEOUT_MSG") +
    section("function untilSim", "function serialPrint") +
    section("async function verify", "const DIRS") +
    "({ verify, wake })",
    {
      ard, epoch: 1, guard() {}, setStage() {}, holdAvr() {}, releaseAvr() {},
      same: (a, b) => a === b,
      readBoard: async () => { captures.push(ard.t); return frame(ard); },
    },
  );
  const result = verify(1, 0, "expected");
  for (let ms = 0; ms <= 19000; ms += 100) {
    ard.t = ms;
    if (ms === 6000 && line) { ard.lines.push(line); wake(line); }
    wake();
    await new Promise(resolve => setImmediate(resolve));
  }
  return { verdict: await result, captures };
}

const match = () => ({ board: "expected", detected: true });
test("a matching detection is valid only after DONE and settling", async () => {
  const { verdict, captures } = await turn("DONE 4", match);
  assert.equal(verdict.ok, true);
  assert.ok(verdict.at >= 8500 && verdict.at < 18500);
  assert.ok(captures.some(t => t >= 8500 && t <= verdict.at));
});

test("an unavailable or stalled camera cannot return the drawn board as a detection", async () => {
  let stalled = false;
  let expired = false;
  const readBoard = vm.runInNewContext(
    section("async function readBoard", "// ── stages") + "readBoard",
    {
      visionOn: false, physical: [], copy: b => b, drawFrame() {}, setStage() {},
      guard() {}, loadVision: async () => stalled ? new Promise(() => {}) : undefined,
      setTimeout(fn, delay) {
        assert.equal(delay, 60000);
        return setImmediate(() => { expired = true; fn(); });
      },
      clearTimeout: clearImmediate,
    },
  );
  await assert.rejects(readBoard(1), /camera is unavailable/);
  assert.equal(expired, false);
  stalled = true;
  await assert.rejects(readBoard(1), /camera is unavailable/);
  assert.equal(expired, true);
});

test("stale, undetected, missing and late evidence never verifies a move", async () => {
  for (const [line, frame] of [
    [null, match], ["DONE 3", match],
    ["DONE 4", () => ({ board: "expected", detected: false })],
    ["DONE 4", () => ({ board: "expected", skipped: true })],
    ["DONE 4", a => a.t < 8500 ? match() : { board: "wrong", detected: true }],
    ["DONE 4", a => { a.t = 18500; return match(); }],
  ]) assert.equal((await turn(line, frame)).verdict.ok, false);
});
