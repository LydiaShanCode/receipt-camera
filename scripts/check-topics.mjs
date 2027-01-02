import assert from "node:assert/strict";
import match from "../topics.js";
import handler from "../api/topics.js";

const {topicIds}=match;
assert.deepEqual(topicIds(["Train for a half-marathon","Run a 5k","Jog more"]),["running"]);
assert.deepEqual(topicIds(["Run my own business","save $10k","Save more money"]),["business","saving"]);
assert.deepEqual(topicIds(["Read 12 books and work out","go to the gym"]),["books","fitness"]);
assert.deepEqual(topicIds(["Write my first book"]),["writing"]);
assert.deepEqual(topicIds(["QZ private@example.com"]),[]);

const original=global.fetch,keys=[];
try{
  global.fetch=async url=>{
    const key=url.split("/").pop();
    keys.push(key);
    return {ok:true,json:async()=>({key,value:"3"})};
  };
  const run=(topics,headers={"x-lucky-topics":"1"})=>handler(
    {method:topics?"POST":"GET",headers,body:{topics}},
    {setHeader(){},status(n){return {end:()=>n}},json:data=>data}
  );
  assert.equal(await run(["books","private text"]),400);
  assert.equal(await run(["__proto__"]),400);
  assert.equal(await run(["books"],{}),403);
  assert.equal(keys.length,0);
  assert.equal(await run(["books","books","running"]),204);
  assert.equal(keys.length,2);
  const result=await run();
  assert.equal(result.partial,false);
  assert.equal(result.counts.books,3);
}finally{global.fetch=original}
