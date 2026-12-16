/* === INSTÄLLNINGAR ===
   FORMSPREE_ID: ID från formspree.io (de sista tecknen i formulärets adress).
   Lämnas det tomt öppnas besökarens mejlprogram i stället. */
var FORMSPREE_ID="xeagwawe";
var TO="skrageteknik@gmail.com";
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
var LAB={namn:"Namn",foretag:"Företag",epost:"E-post",tel:"Telefon",meddelande:"Meddelande",besk:"Beskrivning",material:"Material",antal:"Antal",tolerans:"Toleranskrav",ytbehandling:"Ytbehandling",onskad_lev:"Önskad leverans",filer:"Filer"};
var forms=document.querySelectorAll("form.ff");
Array.prototype.forEach.call(forms,function(f){
  var msg=f.querySelector(".msg");
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var d=new FormData(f);
    if(FORMSPREE_ID)d.append("_replyto",d.get("epost"));
    if(FORMSPREE_ID){
      msg.textContent="Skickar …";
      fetch("https://formspree.io/f/"+FORMSPREE_ID,{method:"POST",body:d,headers:{Accept:"application/json"}})
        .then(function(r){if(r.ok){f.reset();msg.textContent=f.getAttribute("data-ok");}else{throw 0;}})
        .catch(function(){msg.textContent="Något gick fel. Mejla gärna direkt till "+TO+" eller ring 076-901 51 25.";});
      return;
    }
    var lines=[];
    d.forEach(function(v,k){if(k.charAt(0)!=="_"&&v)lines.push((LAB[k]||k)+": "+v);});
    location.href="mailto:"+TO+"?subject="+encodeURIComponent(f.getAttribute("data-sub")+" "+(d.get("foretag")||d.get("namn")))+"&body="+encodeURIComponent(lines.join("\n"));
    msg.textContent="Ditt mejlprogram öppnas med meddelandet ifyllt.";
  });
});
