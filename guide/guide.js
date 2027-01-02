"use strict";
const el=id=>document.getElementById(id);
const logo=el("brand").getContext("2d");
logo.fillStyle="#095dcc";
drawMark(logo,305,4,594,102);

const photo=document.querySelector("figure img");
let format="wide";
function preview(){
  const distance=el("distance").value;
  const intentions=["Run "+distance+" km","Host more dinners","Shoot a roll of film a month"];
  el("distanceLabel").textContent=distance;
  el("cost").textContent="$"+moneyText(resolutionCents(intentions[0]));
  for(const mode of ["wide","mini"])el(mode).setAttribute("aria-pressed",mode===format);
  if(!photo.naturalWidth)return;
  const fortune=makeFortune(intentions);
  const receipt=el("receipt");
  const info=renderReceipt(receipt,{name:"Alex",photo,intentions,word:fortune.yearWord,fortune,
    tone:"dither",brightness:5,crop:50,seq:27,time:new Date(2026,11,31,23,59)},format);
  receipt.setAttribute("aria-label",el(format).textContent+" sample receipt. "+intentions.join(". ")+". Total $"+moneyText(info.prices.total));
}
for(const mode of ["wide","mini"])el(mode).onclick=()=>{format=mode;preview()};
el("distance").oninput=preview;
function illustrate(){
  for(const [id,tone] of [["hard","threshold"],["soft","dither"]]){
    const canvas=el(id);
    canvas.width=canvas.height=256;
    canvas.getContext("2d").drawImage(photoBitmap(photo,256,256,{brightness:5,crop:50,tone},0,0),0,0);
  }
  preview();
}
if(photo.naturalWidth)illustrate();
else{preview();photo.addEventListener("load",illustrate,{once:true})}
