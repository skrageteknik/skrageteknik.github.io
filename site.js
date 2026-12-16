/* === INSTÄLLNINGAR ===
   FORMSPREE_ID: ID från formspree.io (de sista tecknen i formulärets adress).
   Lämnas det tomt öppnas besökarens mejlprogram i stället. */
var FORMSPREE_ID="xeagwawe";
var TO="skrageteknik@gmail.com";
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
var f=document.getElementById("f");
if(f){
  var msg=document.getElementById("msg");
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var d=new FormData(f);
    if(FORMSPREE_ID)d.append("_replyto",d.get("epost"));
    if(FORMSPREE_ID){
      msg.textContent="Skickar …";
      fetch("https://formspree.io/f/"+FORMSPREE_ID,{method:"POST",body:d,headers:{Accept:"application/json"}})
        .then(function(r){if(r.ok){f.reset();msg.textContent="Tack! Din förfrågan är skickad. Jag återkommer så snart jag kan.";}else{throw 0;}})
        .catch(function(){msg.textContent="Något gick fel. Mejla gärna direkt till "+TO+" eller ring 076-901 51 25.";});
      return;
    }
    var body="Namn: "+d.get("namn")+"\nFöretag: "+d.get("foretag")+"\nE-post: "+d.get("epost")+"\nTelefon: "+d.get("tel")+"\n\n"+d.get("besk")+"\n\nMaterial: "+d.get("material")+"\nAntal: "+d.get("antal")+"\nToleranskrav: "+d.get("tolerans")+(d.get("ytbehandling")?"\nYtbehandling: "+d.get("ytbehandling"):"")+(d.get("onskad_lev")?"\nÖnskad leverans: "+d.get("onskad_lev"):"")+(d.get("filer")?"\nFiler: "+d.get("filer"):"");
    location.href="mailto:"+TO+"?subject="+encodeURIComponent("Offertförfrågan från "+(d.get("foretag")||d.get("namn")))+"&body="+encodeURIComponent(body);
    msg.textContent="Ditt mejlprogram öppnas med förfrågan ifylld.";
  });
}
