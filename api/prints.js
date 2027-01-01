// Separate previews from the public tally. No receipt content leaves the browser.
const key = process.env.VERCEL_ENV === "production"
  ? "lucky27_receipts_f8d9a7c34125eb027b"
  : "lucky27_preview_f8d9a7c34125eb027b";

module.exports = async function prints(req,res){
  res.setHeader("Cache-Control","no-store");
  const print=req.method==="POST";
  if(!print && req.method!=="GET"){
    res.setHeader("Allow","GET, POST");
    return res.status(405).end();
  }
  // Other sites cannot submit a cross-origin form to bump the total.
  if(print && (req.headers["x-lucky-print"]!=="1" ||
      (req.headers.origin && req.headers.origin!=="https://"+req.headers.host))){
    return res.status(403).end();
  }
  try{
    const response=await fetch("https://countapi.mileshilliard.com/api/v1/"+(print?"hit":"get")+"/"+key,{
      cache:"no-store",signal:AbortSignal.timeout(5000)
    });
    const data=await response.json();
    if(!print && response.status===404 && data.error==="Key not found"){
      return res.json({count:0});
    }
    const count=Number(data.value);
    if(response.ok && data.key===key && Number.isSafeInteger(count) && count>=0 && data.value!=null){
      return res.json({count});
    }
  }catch{}
  return res.status(503).json({error:"Counter unavailable"});
};
