"use strict";
const {resolutionTopics}=require("../topics.js");
const prefix=process.env.VERCEL_ENV==="production"?"l27_resolution_83bc0_":"l27_test_83bc0_";

async function tally(id,write){
  const key=prefix+id;
  const r=await fetch("https://countapi.mileshilliard.com/api/v1/"+(write?"hit":"get")+"/"+key,
    {cache:"no-store",signal:AbortSignal.timeout(4500)});
  const data=await r.json();
  if(!write && r.status===404 && data.error==="Key not found")return 0;
  const count=Number(data.value);
  if(!r.ok||data.key!==key||data.value==null||!Number.isSafeInteger(count)||count<0)throw Error("Unavailable");
  return count;
}

module.exports=async function topics(req,res){
  res.setHeader("Cache-Control","no-store");
  const write=req.method==="POST";
  if(!write && req.method!=="GET"){
    res.setHeader("Allow","GET, POST");
    return res.status(405).end();
  }
  let ids=Object.keys(resolutionTopics);
  if(write){
    if(req.headers["x-lucky-topics"]!=="1" || (req.headers.origin && req.headers.origin!=="https://"+req.headers.host))return res.status(403).end();
    const input=req.body?.topics;
    if(!Array.isArray(input)||!input.length||input.length>ids.length||
       input.some(id=>typeof id!=="string"||!Object.hasOwn(resolutionTopics,id)))return res.status(400).end();
    ids=[...new Set(input)];
  }
  const results=await Promise.allSettled(ids.map(id=>tally(id,write)));
  const counts={};
  results.forEach((result,i)=>{if(result.status==="fulfilled")counts[ids[i]]=result.value});
  const partial=Object.keys(counts).length!==ids.length;
  if(!Object.keys(counts).length)return res.status(503).end();
  if(write)return res.status(partial?503:204).end();
  if(!partial)res.setHeader("Vercel-CDN-Cache-Control","public, s-maxage=30");
  return res.json({counts,partial});
};
