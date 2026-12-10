const g=document.createElement("div");g.id="shafee-glow";document.body.append(g);
const bar=document.createElement("div");bar.id="shafee-progress";document.body.append(bar);
addEventListener("pointermove",e=>{g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});
addEventListener("scroll",()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
console.log("%cMohammad Shafee — Built with AI. Made to inspire.","color:#d96a5f;font-size:14px");
