/* === INSTÄLLNINGAR ===
   FORMSPREE_ID: ID från formspree.io (de sista tecknen i formulärets adress).
   Lämnas det tomt öppnas besökarens mejlprogram i stället. */
var FORMSPREE_ID="xeagwawe";
var TO="skrageteknik@gmail.com";
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
var f=document.getElementById("f");
if(f){
  var msg=document.getElementById("msg"),fi=document.getElementById("fil"),clr=document.getElementById("clr");
  function uppd(){var n=fi.files.length;clr.hidden=!n;clr.textContent=n>1?"Ta bort valda filer ("+n+")":"Ta bort vald fil";}
  fi.addEventListener("change",uppd);
  clr.addEventListener("click",function(){fi.value="";uppd();});
  f.addEventListener("reset",function(){setTimeout(uppd,0);});
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var d=new FormData(f);
    if(FORMSPREE_ID){
      msg.textContent="Skickar …";
      fetch("https://formspree.io/f/"+FORMSPREE_ID,{method:"POST",body:d,headers:{Accept:"application/json"}})
        .then(function(r){if(r.ok){f.reset();msg.textContent="Tack! Din förfrågan är skickad. Jag återkommer så snart jag kan.";}else{throw 0;}})
        .catch(function(){msg.textContent="Något gick fel. Mejla gärna direkt till "+TO+" eller ring 076-901 51 25.";});
      return;
    }
    var fil=fi.files,namn=[];
    for(var i=0;i<fil.length;i++)namn.push(fil[i].name);
    var body="Namn: "+d.get("namn")+"\nFöretag: "+d.get("foretag")+"\nE-post: "+d.get("epost")+"\nTelefon: "+d.get("tel")+"\n\n"+d.get("besk")+(namn.length?"\n\nFiler att bifoga: "+namn.join(", "):"");
    location.href="mailto:"+TO+"?subject="+encodeURIComponent("Offertförfrågan från "+(d.get("foretag")||d.get("namn")))+"&body="+encodeURIComponent(body);
    msg.textContent=namn.length?"Ditt mejlprogram öppnas. Glöm inte att bifoga: "+namn.join(", ")+".":"Ditt mejlprogram öppnas med förfrågan ifylld.";
  });
}
