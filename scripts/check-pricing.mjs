import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const {priceResolutions, resolutionCents, moneyText} = vm.runInNewContext(
  readFileSync(new URL("../receipt.js", import.meta.url),"utf8") +
  "\n({priceResolutions, resolutionCents, moneyText})"
);
for (const goals of [
  ["Run a 5K","Run a 10K","Run a half marathon","Run a marathon"],
  ["Read one book","Read 10 books","Read 50 books"],
  ["Walk monthly","Walk weekly","Walk daily"],
  ["Save $100","Save $1,000","Save $10,000"],
]) {
  const costs = goals.map(resolutionCents);
  for(let i=1;i<costs.length;i++) assert.ok(costs[i]>costs[i-1],goals[i]);
}
const example = ["Drink more water","Learn to play jazz","Run a marathon"];
assert.equal(moneyText(priceResolutions(example).total),"51.97");
assert.equal(resolutionCents("  RUN A MARATHON  "), resolutionCents(example[2]));
for(let count=0;count<=8;count++){
  const rows = Array.from({length:count},(_,i)=>example[i%3]);
  const {items,subtotal,total}=priceResolutions(rows);
  assert.equal(items.length,count);
  const printedCents=items.map(n=>Number(moneyText(n).replace(".","")));
  assert.equal(subtotal,printedCents.reduce((sum,n)=>sum+n,0));
  assert.equal(total,subtotal);
  assert.equal(priceResolutions(rows.reverse()).total,total);
}
