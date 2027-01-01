import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import handler from "../api/prints.js";

const requests=[];
const output={hidden:true};
const counter=vm.runInNewContext(readFileSync(new URL("../counter.js",import.meta.url),"utf8")+"\nprintCounter",{
  document:{body:{dataset:{page:"start"}},getElementById:()=>output,addEventListener(){}},
  setInterval(){},
  fetch:(url,options)=>new Promise(resolve=>requests.push({url,options,resolve}))
});
const reply=count=>({ok:true,json:async()=>({count})});
const first=counter.record();
assert.equal(requests[1].options.method,"POST");
assert.equal(requests[1].options.body,undefined);
requests[1].resolve(reply(1));
await first;
requests[0].resolve(reply(0));
await new Promise(resolve=>setImmediate(resolve));
assert.equal(output.textContent,"1 receipt printed");
assert.equal(output.hidden,false);

const original=global.fetch;
try{
  let hits=0;
  global.fetch=async url=>{
    const key=url.split("/").pop();
    if(url.includes("/hit/"))hits++;
    return hits?{ok:true,json:async()=>({key,value:String(hits)})}:{status:404,json:async()=>({error:"Key not found"})};
  };
  const run=(method,headers={})=>handler({method,headers},{
    setHeader(){},status(n){return {end:()=>n,json:()=>n}},json:({count})=>count
  });
  assert.equal(await run("GET"),0);
  assert.equal(await run("POST"),403);
  assert.equal(await run("POST",{"x-lucky-print":"1",origin:"https://other.test",host:"booth.test"}),403);
  assert.equal(await run("POST",{"x-lucky-print":"1"}),1);
  assert.equal(await run("GET"),1);
  global.fetch=async()=>{throw Error("offline")};
  assert.equal(await run("GET"),503);
}finally{global.fetch=original}
