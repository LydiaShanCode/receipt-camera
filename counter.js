"use strict";
const printCounter=(()=>{
  const output=document.getElementById("printCount");
  let total=-1;
  async function refresh(increment=false){
    try{
      const options=increment
        ? {method:"POST",headers:{"X-Lucky-Print":"1"},keepalive:true}
        : {cache:"no-store"};
      const response=await fetch("/api/prints",options);
      if(!response.ok)return;
      const {count}=await response.json();
      // A slow read may arrive after a newer print.
      if(!Number.isSafeInteger(count)||count<0||count<=total)return;
      total=count;
      output.textContent=count.toLocaleString("en-US")+(count===1?" receipt printed":" receipts printed");
      output.hidden=false;
    }catch{} // A network problem must never prompt a duplicate print.
  }
  function read(){
    if(!document.hidden && document.body.dataset.page==="start")refresh();
  }
  read();
  document.addEventListener("visibilitychange",read);
  setInterval(read,60000);
  return {read,record:()=>refresh(true)};
})();
