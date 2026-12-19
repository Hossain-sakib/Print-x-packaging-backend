import assert from "node:assert/strict";
import test from "node:test";
import { calc, rules } from "../src/pricing.mjs";

const bag = { h:7, w:8, f:2, quantity:1000, colors:2, paper:0, handle:0, lamination:"none" };

test("chooses rotated Hashi and includes every base production charge", () => {
  const total = (10.5 * 11.25 * 2.5 * 21 + 280 + 630 + 3500 + 800 + 1470 + 1200) * 1.3;
  assert.deepEqual(calc(bag,rules), {
    total:Math.round(total*100)/100, perBag:18.31, machine:"Hashi", sheet:[10.5,11.25], sheets:2100, plates:2
  });
});

test("enforces paper eligibility and supports administrator-defined charges", () => {
  assert.throws(() => calc({...bag,paper:6,lamination:"matte"},rules), /unavailable/);
  const config = { ...rules,extras:[{name:"Eyelet",basis:"bag",rate:1,active:true}] };
  assert.equal(calc({...bag,extras:[0,0]},config).total,19606.03);
});
