const API =
"https://TU_SCRIPT/exec";

function onScanSuccess(decodedText){

 fetch(API,{

  method:"POST",

  body:JSON.stringify({
   ean:decodedText
  })

 })

 .then(r=>r.json())

 .then(data=>{

  document.getElementById(
   "resultado"
  ).innerHTML=

   "✓ " + data.producto;

 })

}

new Html5QrcodeScanner(
 "reader",
 {
  fps:10,
  qrbox:250
 }
).render(onScanSuccess);