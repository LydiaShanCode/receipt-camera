"use strict";
const trends=(()=>{
  const $=id=>document.getElementById(id);
  const dialog=$("trends"), list=$("ranking"), note=$("trendStatus"), share=$("shareTopics");
  let submitted=false, request=0;
  function record(lines){
    if(submitted||!share.checked)return;
    const topics=topicIds(lines);
    if(!topics.length)return;
    // Count the first completed version only, even if the fortune or photo changes.
    submitted=true;
    share.disabled=true;
    fetch("/api/topics",{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json","X-Lucky-Topics":"1"},
      body:JSON.stringify({topics}),keepalive:true}).catch(()=>{});
  }
  function reset(){
    submitted=false;share.disabled=false;share.checked=share.defaultChecked;
  }
  async function load(){
    const current=++request;
    note.textContent="Loading…";
    list.replaceChildren();
    try{
      const response=await fetch("/api/topics",{credentials:"omit"});
      if(!response.ok)throw Error();
      const {counts,partial}=await response.json();
      if(current!==request)return;
      const rows=Object.entries(resolutionTopics)
        .map(([id,[label]])=>[label,counts[id]])
        .filter(([,n])=>Number.isSafeInteger(n)&&n>0)
        .sort(([a,x],[b,y])=>y-x||a.localeCompare(b));
      for(const [label,n] of rows){
        const row=document.createElement("li"), name=document.createElement("span"), value=document.createElement("strong");
        name.textContent=label;value.textContent=n.toLocaleString("en-US");
        row.style.setProperty("--share",100*n/rows[0][1]+"%");
        row.append(name,value);list.append(row);
      }
      note.textContent=partial?"Some counts are unavailable.":rows.length?"":"No shared resolutions yet.";
    }catch{if(current===request)note.textContent="Counts unavailable. Try refreshing."}
  }
  function open(){
    if(!dialog.open)dialog.showModal();
    load();
  }
  $("popular").onclick=open;
  $("refreshTrends").onclick=load;
  if(location.hash==="#popular")open();
  window.addEventListener("hashchange",()=>{if(location.hash==="#popular")open()});
  return {reset,record};
})();
