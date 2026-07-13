const ip="play.noxelmine.ir";

const btn=document.getElementById("copyIP");
if(btn){
btn.addEventListener("click",async()=>{
try{
await navigator.clipboard.writeText(ip);
btn.textContent="IP کپی شد!";
setTimeout(()=>btn.textContent="کپی IP سرور",2000);
}catch(e){
alert(ip);
}
});
}

const players=document.getElementById("players");
if(players){
fetch("https://api.mcsrvstat.us/3/"+ip)
.then(r=>r.json())
.then(data=>{
if(data.online){
players.textContent=`${data.players.online} / ${data.players.max} بازیکن آنلاین`;
}else{
players.textContent="سرور آفلاین است";
}
})
.catch(()=>players.textContent="عدم دریافت اطلاعات");
}
