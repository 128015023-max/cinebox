// [title, Wikipedia page, release date, genres, rating, minutes, director, language, tagline]
// Ratings are approximate. Posters and summaries are loaded from Wikipedia at runtime.
const D=[
["The Matrix","The_Matrix","1999-03-31",["Sci-Fi","Action"],8.7,136,"The Wachowskis","English","A hacker finds out reality is a simulation."],
["Spirited Away","Spirited_Away","2001-07-20",["Animation","Fantasy"],8.6,125,"Hayao Miyazaki","Japanese","A girl takes a job at a bathhouse run by spirits."],
["The Dark Knight","The_Dark_Knight_(film)","2008-07-18",["Action","Crime"],9.0,152,"Christopher Nolan","English","Batman faces the Joker in Gotham."],
["Inception","Inception","2010-07-16",["Sci-Fi","Thriller"],8.8,148,"Christopher Nolan","English","A thief steals secrets by entering dreams."],
["Interstellar","Interstellar_(film)","2014-11-07",["Sci-Fi","Drama"],8.7,169,"Christopher Nolan","English","Explorers cross a wormhole to save humanity."],
["Whiplash","Whiplash_(2014_film)","2014-10-10",["Drama","Music"],8.5,106,"Damien Chazelle","English","A drummer pushes through a brutal teacher."],
["Mad Max: Fury Road","Mad_Max:_Fury_Road","2015-05-15",["Action","Sci-Fi"],8.1,120,"George Miller","English","A desert chase to escape a tyrant."],
["Your Name","Your_Name","2016-08-26",["Animation","Romance"],8.4,106,"Makoto Shinkai","Japanese","Two teenagers mysteriously swap bodies."],
["La La Land","La_La_Land","2016-12-09",["Romance","Music"],8.0,128,"Damien Chazelle","English","A musician and an actress chase their dreams."],
["Get Out","Get_Out","2017-02-24",["Horror","Thriller"],7.8,104,"Jordan Peele","English","A weekend visit turns into a nightmare."],
["Coco","Coco_(2017_film)","2017-11-22",["Animation","Music"],8.4,105,"Lee Unkrich","English","A boy enters the Land of the Dead."],
["Spider-Man: Into the Spider-Verse","Spider-Man:_Into_the_Spider-Verse","2018-12-14",["Animation","Action"],8.4,117,"Persichetti, Ramsey, Rothman","English","Miles Morales meets Spider-People from other worlds."],
["Avengers: Endgame","Avengers:_Endgame","2019-04-26",["Action","Sci-Fi"],8.4,181,"The Russo Brothers","English","The Avengers try to undo the Snap."],
["Parasite","Parasite_(2019_film)","2019-05-30",["Thriller","Drama"],8.5,132,"Bong Joon-ho","Korean","A poor family schemes its way into a rich home."],
["Joker","Joker_(2019_film)","2019-10-04",["Crime","Drama"],8.4,122,"Todd Phillips","English","A failed comedian spirals into violence."],
["Master","Master_(2021_film)","2021-01-13",["Action","Drama"],7.3,179,"Lokesh Kanagaraj","Tamil","A professor clashes with a gangster."],
["Dune","Dune_(2021_film)","2021-10-22",["Sci-Fi","Drama"],8.0,155,"Denis Villeneuve","English","A noble family takes a dangerous desert planet."],
["RRR","RRR_(film)","2022-03-25",["Action","Drama"],7.8,182,"S. S. Rajamouli","Telugu","Two revolutionaries form an unlikely bond."],
["Vikram","Vikram_(2022_film)","2022-06-03",["Action","Crime"],8.3,174,"Lokesh Kanagaraj","Tamil","A special agent hunts masked killers."],
["Kantara","Kantara_(film)","2022-09-30",["Action","Fantasy"],8.2,148,"Rishab Shetty","Kannada","A village, a forest and a folk deity collide."]
];
const M=D.map(([t,w,d,g,r,m,dir,lang,s])=>({t,w,d,g,r,m,dir,lang,s}));
const $=id=>document.getElementById(id);
const store={get(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let wl=new Set(store.get("cb_wl",[])), mine=store.get("cb_mine",{}), wlOnly=false;
const sel=new Set(), info={};
const GENRES=[...new Set(M.flatMap(m=>m.g))].sort(), LANGS=[...new Set(M.map(m=>m.lang))].sort();
const esc=s=>{const e=document.createElement("div");e.textContent=s;return e.innerHTML};
const year=m=>m.d.slice(0,4);
function grad(t){let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))%360;return `linear-gradient(160deg,hsl(${h} 55% 38%),hsl(${(h+55)%360} 60% 20%))`}
const fmtDate=d=>new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});

async function loadInfo(m){
  if(info[m.t])return info[m.t];
  const key="cb_w_"+m.w;
  try{const c=sessionStorage.getItem(key);if(c)return info[m.t]=JSON.parse(c)}catch(e){}
  try{
    const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(m.w));
    if(!r.ok)throw new Error(r.status);
    const j=await r.json(), bad=j.type==="disambiguation";
    const o={img:bad?"":(j.thumbnail&&j.thumbnail.source)||"",text:bad?"":j.extract||"",url:(j.content_urls&&j.content_urls.desktop.page)||""};
    try{sessionStorage.setItem(key,JSON.stringify(o))}catch(e){}
    return info[m.t]=o;
  }catch(e){return info[m.t]={img:"",text:"",url:""}}
}
function addImg(poster,m,i){
  if(!i.img||poster.querySelector("img"))return;
  const img=document.createElement("img");img.alt=m.t+" poster";img.referrerPolicy="no-referrer";
  img.onerror=()=>img.remove();img.src=i.img;poster.prepend(img);
}
function list(){
  const q=$("q").value.trim().toLowerCase(),min=+$("rating").value,f=$("from").value,to=$("to").value,lg=$("lang").value,so=$("sort").value;
  return M.filter(m=>m.t.toLowerCase().includes(q)&&m.r>=min&&(!sel.size||m.g.some(g=>sel.has(g)))&&(!lg||m.lang===lg)&&(!f||m.d>=f)&&(!to||m.d<=to)&&(!wlOnly||wl.has(m.t)))
   .sort((a,b)=>so==="rating"?b.r-a.r:so==="new"?b.d.localeCompare(a.d):so==="old"?a.d.localeCompare(b.d):so==="short"?a.m-b.m:a.t.localeCompare(b.t));
}
function render(){
  const L=list(), avg=L.length?(L.reduce((s,m)=>s+m.r,0)/L.length).toFixed(1):"-";
  $("count").textContent=`${L.length} of ${M.length} movies · average rating ${avg}`;
  $("wlCount").textContent=wl.size;
  $("grid").innerHTML=L.length?L.map(m=>{const i=M.indexOf(m),on=wl.has(m.t);return `
   <article class="card">
    <button class="open" data-i="${i}" aria-label="Open details for ${esc(m.t)}">
     <div class="poster" data-p="${i}" style="background:${grad(m.t)}"><span>${esc(m.t)}</span><b class="badge">★ ${m.r.toFixed(1)}</b></div>
     <div class="meta"><h3>${esc(m.t)}</h3><p>${year(m)} · ${m.lang} · ${m.m} min</p></div>
    </button>
    <button class="heart" data-h="${i}" aria-pressed="${on}" aria-label="${on?"Remove from":"Add to"} watchlist: ${esc(m.t)}">♥</button>
   </article>`}).join(""):
   `<div class="empty"><strong>No movies match these filters.</strong><br>${wlOnly?"Your watchlist is empty or filtered out. Tap the heart on a movie to save it.":"Lower the minimum rating, widen the dates, or clear a genre."}</div>`;
  L.forEach(m=>{const i=M.indexOf(m);loadInfo(m).then(o=>{const p=document.querySelector(`[data-p="${i}"]`);if(p)addImg(p,m,o)})});
}
function toggleWl(i){const t=M[i].t;wl.has(t)?wl.delete(t):wl.add(t);store.set("cb_wl",[...wl]);render()}

function similar(m){
  return M.filter(o=>o!==m).map(o=>({o,n:o.g.filter(g=>m.g.includes(g)).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n||b.o.r-a.o.r).slice(0,4).map(x=>x.o);
}
function openModal(i){
  const m=M[i],dlg=$("dlg"),on=wl.has(m.t),my=mine[m.t]||0;
  dlg.innerHTML=`<button class="x" aria-label="Close" data-close>✕</button>
   <div class="mwrap"><div class="poster" id="mp" style="background:${grad(m.t)}"><span>${esc(m.t)}</span></div>
   <div><h2>${esc(m.t)}</h2><p class="sub">${fmtDate(m.d)} · ${m.m} min · ${esc(m.lang)} · Directed by ${esc(m.dir)}</p>
    <div class="tags"><span>★ ${m.r.toFixed(1)} rating</span>${m.g.map(g=>`<span>${g}</span>`).join("")}</div>
    <p class="desc" id="md">${esc(m.s)}</p>
    <div class="row"><button data-wl="${i}" aria-pressed="${on}">${on?"On your watchlist":"Add to watchlist"}</button>
     <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.t+" "+year(m)+" trailer")}">Watch trailer</a><a id="mw" target="_blank" rel="noopener" hidden>Read more on Wikipedia</a></div>
    <p class="sub">Your rating</p><div class="stars" role="group" aria-label="Your rating">${[1,2,3,4,5].map(n=>`<button data-s="${n}" data-i="${i}" class="${n<=my?"on":""}" aria-label="${n} star${n>1?"s":""}">★</button>`).join("")}</div>
    <p class="sub">If you like this, try</p><div class="sim">${similar(m).map(o=>`<button data-open="${M.indexOf(o)}">${esc(o.t)}</button>`).join("")}</div>
   </div></div>`;
  if(!dlg.open)dlg.showModal();
  loadInfo(m).then(o=>{
    if($("mp"))addImg($("mp"),m,o);
    if(o.text&&$("md"))$("md").textContent=o.text;
    if(o.url&&$("mw")){$("mw").href=o.url;$("mw").hidden=false}
  });
}
$("dlg").addEventListener("click",e=>{
  const t=e.target;
  if(t===$("dlg")||t.closest("[data-close]"))return $("dlg").close();
  const w=t.closest("[data-wl]"),s=t.closest("[data-s]"),o=t.closest("[data-open]");
  if(w){toggleWl(+w.dataset.wl);openModal(+w.dataset.wl)}
  if(s){const m=M[+s.dataset.i],n=+s.dataset.s;mine[m.t]=mine[m.t]===n?0:n;store.set("cb_mine",mine);openModal(+s.dataset.i)}
  if(o)openModal(+o.dataset.open);
});
$("grid").addEventListener("click",e=>{
  const h=e.target.closest("[data-h]"),o=e.target.closest(".open");
  if(h)toggleWl(+h.dataset.h);else if(o)openModal(+o.dataset.i);
});

GENRES.forEach(g=>{
  const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=g;b.setAttribute("aria-pressed","false");
  b.onclick=()=>{sel.has(g)?sel.delete(g):sel.add(g);b.setAttribute("aria-pressed",sel.has(g));render()};
  $("genres").appendChild(b);
});
LANGS.forEach(l=>{const o=document.createElement("option");o.value=o.textContent=l;$("lang").appendChild(o)});
["q","rating","from","to","sort","lang"].forEach(id=>$(id).addEventListener("input",()=>{$("ratingOut").textContent=(+$("rating").value).toFixed(1);render()}));
$("reset").onclick=()=>{$("filters").reset();sel.clear();wlOnly=false;$("wlOnly").setAttribute("aria-pressed","false");
  document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed","false"));$("ratingOut").textContent="0.0";render()};
$("wlOnly").onclick=()=>{wlOnly=!wlOnly;$("wlOnly").setAttribute("aria-pressed",wlOnly);render()};
$("roulette").onclick=()=>{
  const L=list(),b=$("roulette");if(!L.length)return;
  let n=0;const iv=setInterval(()=>{
    b.textContent=L[Math.floor(Math.random()*L.length)].t;
    if(++n>12){clearInterval(iv);b.textContent="Spin again";openModal(M.indexOf(L[Math.floor(Math.random()*L.length)]))}
  },70);
};
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$("q").focus()}
});
render();
