"use strict";
// Saved receipts already contain the photo, text and barcode. Preserve their
// whole aspect ratio and dither only after scaling to the actual print head.
async function savedRaster(file,mode){
  const url=URL.createObjectURL(file), image=new Image();
  try{
    image.src=url;
    await image.decode();
    const w=presets[mode].dots,h=Math.max(1,Math.round(image.naturalHeight*w/image.naturalWidth));
    if(h>16000)throw Error("Receipt too long");
    const out=newCanvas(w,h),ctx=out.getContext("2d");
    ctx.fillStyle="white";ctx.fillRect(0,0,w,h);
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(image,0,0,w,h);
    const bitmap=ctx.getImageData(0,0,w,h), pixels=bitmap.data;
    let row=new Float32Array(w+2), next=new Float32Array(w+2);
    for(let y=0;y<h;y++){
      for(let x=0;x<w;x++){
        const i=(y*w+x)*4;
        const gray=(77*pixels[i]+150*pixels[i+1]+29*pixels[i+2])/256+row[x+1];
        const dot=gray<128?0:255,err=(gray-dot)/16;
        pixels[i]=pixels[i+1]=pixels[i+2]=dot;
        row[x+2]+=7*err;
        next[x]+=3*err;next[x+1]+=5*err;next[x+2]+=err;
      }
      [row,next]=[next,row];next.fill(0);
    }
    ctx.putImageData(bitmap,0,0);
    return out;
  }finally{URL.revokeObjectURL(url)}
}

(()=>{
  const dialog=$("saved"),status=$("savedStatus"),paper=$("savedPaper"),picker=$("savedFiles");
  let files=[],index=0,version=0,sending=false;
  function clear(){
    version++;files=[];index=0;picker.value="";
    paper.replaceChildren();$("savedView").hidden=true;status.textContent="";
  }
  function controls(){
    const mini=state.format==="mini",direct=printers.supported(state.format);
    $("savedWide").setAttribute("aria-pressed",!mini);
    $("savedMini").setAttribute("aria-pressed",mini);
    $("savedNav").hidden=files.length<2;
    $("previousSaved").disabled=index===0;
    $("nextSaved").disabled=index===files.length-1;
    $("savedIndex").textContent=(index+1)+" / "+files.length;
    $("sendSaved").hidden=!direct;
    $("sendSaved").textContent=files.length>1?"Print all ("+files.length+")":"Print";
    $("savedFallback").classList.toggle("primary",!direct);
    $("savedFallback").textContent=(mini?"Save for Cabaro":"System print")+(files.length>1?" · "+(index+1):"");
  }
  async function preview(i){
    const key=++version;
    index=i;controls();
    $("savedView").hidden=true;paper.replaceChildren();status.textContent="";
    if(!files.length)return;
    try{
      const canvas=await savedRaster(files[index],state.format);
      if(key!==version)return;
      paper.append(canvas);paper.scrollTop=0;
      $("savedView").hidden=false;
    }catch{
      if(key===version)status.textContent="Cannot open "+files[i].name+". Choose a PNG or JPG receipt.";
    }
  }
  $("openSaved").onclick=()=>{clear();controls();dialog.showModal()};
  $("pickSaved").onclick=()=>picker.click();
  picker.onchange=()=>{
    if(!picker.files.length)return;
    files=Array.from(picker.files);picker.value="";preview(0);
  };
  $("previousSaved").onclick=()=>preview(index-1);
  $("nextSaved").onclick=()=>preview(index+1);
  $("savedWide").onclick=()=>{format("wide");preview(index)};
  $("savedMini").onclick=()=>{format("mini");preview(index)};
  $("savedFallback").onclick=async()=>{
    try{
      const canvas=paper.firstChild;
      if(state.format==="mini")await saveCanvasPNG(canvas,"mini");
      else await printCanvas(canvas,"wide");
    }catch{status.textContent="Unable to export this receipt."}
  };
  dialog.onclose=clear;
  dialog.oncancel=e=>{if(sending)e.preventDefault()};
  dialog.onclick=null;
  $("sendSaved").onclick=async()=>{
    if(sending||busy||!files.length)return;
    const mode=state.format;
    sending=busy=true;refreshPrinter();
    for(const b of dialog.querySelectorAll("button"))b.disabled=true;
    let sent=0,stage="connect";
    status.textContent="Connecting…";
    try{
      const link=await printers.connect(mode);
      // Decode one at a time. Never retry a partly transferred job.
      for(const file of files){
        stage="decode";
        const canvas=await savedRaster(file,mode);
        paper.replaceChildren(canvas);paper.scrollTop=0;
        index=sent;
        $("savedIndex").textContent=(sent+1)+" / "+files.length;
        status.textContent="Sending "+(sent+1)+" of "+files.length+"…";
        stage="send";
        await link.send(canvas);
        sent++;
        printCounter.record();
      }
      status.textContent=sent===1?"Sent to printer":"Sent "+sent+" receipts";
    }catch(e){
      if(stage!=="decode")printers.drop(mode);
      if(stage==="connect")status.textContent=e.name==="NotFoundError"?"Connection cancelled":"Unable to connect";
      else {
        const failed=files[sent].name;
        // Remove completed jobs so the next click never repeats them.
        files=files.slice(sent);
        await preview(0);
        status.textContent=sent+" sent. "+(stage==="decode"?"Cannot open ":"Check the paper before retrying ")+failed+".";
      }
    }finally{
      sending=busy=false;refreshPrinter();
      for(const b of dialog.querySelectorAll("button"))b.disabled=false;
      controls();
    }
  };
})();
