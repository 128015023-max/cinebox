// Sample data: ratings are approximate, for demo purposes only.
const MOVIES = [
 {t:"The Matrix",d:"1999-03-31",g:["Sci-Fi","Action"],r:8.7,s:"A hacker learns the world he lives in is a simulation."},
 {t:"Spirited Away",d:"2001-07-20",g:["Animation","Fantasy"],r:8.6,s:"A girl takes a job at a bathhouse run by spirits."},
 {t:"The Dark Knight",d:"2008-07-18",g:["Action","Crime"],r:9.0,s:"Batman faces the Joker in Gotham."},
 {t:"Inception",d:"2010-07-16",g:["Sci-Fi","Thriller"],r:8.8,s:"A thief steals secrets by entering people's dreams."},
 {t:"Interstellar",d:"2014-11-07",g:["Sci-Fi","Drama"],r:8.7,s:"Explorers travel through a wormhole to save humanity."},
 {t:"Whiplash",d:"2014-10-10",g:["Drama","Music"],r:8.5,s:"A drummer pushes through a brutal instructor."},
 {t:"Mad Max: Fury Road",d:"2015-05-15",g:["Action","Sci-Fi"],r:8.1,s:"A desert chase to escape a tyrant."},
 {t:"Your Name",d:"2016-08-26",g:["Animation","Romance"],r:8.4,s:"Two teenagers mysteriously swap bodies."},
 {t:"La La Land",d:"2016-12-09",g:["Romance","Music"],r:8.0,s:"A musician and an actress chase dreams in LA."},
 {t:"Get Out",d:"2017-02-24",g:["Horror","Thriller"],r:7.8,s:"A weekend visit turns into a nightmare."},
 {t:"Coco",d:"2017-11-22",g:["Animation","Music"],r:8.4,s:"A boy enters the Land of the Dead to find his family's past."},
 {t:"Spider-Man: Into the Spider-Verse",d:"2018-12-14",g:["Animation","Action"],r:8.4,s:"Miles Morales meets Spider-People from other worlds."},
 {t:"Avengers: Endgame",d:"2019-04-26",g:["Action","Sci-Fi"],r:8.4,s:"The Avengers try to undo the Snap."},
 {t:"Parasite",d:"2019-05-30",g:["Thriller","Drama"],r:8.5,s:"A poor family schemes its way into a rich household."},
 {t:"Joker",d:"2019-10-04",g:["Crime","Drama"],r:8.4,s:"A failed comedian spirals into violence."},
 {t:"Master",d:"2021-01-13",g:["Action","Drama"],r:7.3,s:"A professor clashes with a gangster at a juvenile home."},
 {t:"Dune",d:"2021-10-22",g:["Sci-Fi","Drama"],r:8.0,s:"A noble family takes control of a dangerous desert planet."},
 {t:"RRR",d:"2022-03-25",g:["Action","Drama"],r:7.8,s:"Two revolutionaries form a bond in pre-independence India."},
 {t:"Vikram",d:"2022-06-03",g:["Action","Crime"],r:8.3,s:"A special agent hunts masked killers."},
 {t:"Kantara",d:"2022-09-30",g:["Action","Fantasy"],r:8.2,s:"A village, a forest and a folk deity collide."}
];
const $ = id => document.getElementById(id);
const allGenres = [...new Set(MOVIES.flatMap(m => m.g))].sort();
const selected = new Set();

function posterColor(title){
  let h = 0; for (const c of title) h = (h*31 + c.charCodeAt(0)) % 360;
  return `linear-gradient(135deg,hsl(${h} 60% 35%),hsl(${(h+50)%360} 65% 25%))`;
}
function fmt(d){ return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); }
function esc(s){ const e=document.createElement("div"); e.textContent=s; return e.innerHTML; }

function render(){
  const q = $("q").value.trim().toLowerCase();
  const min = parseFloat($("rating").value);
  const from = $("from").value, to = $("to").value;
  let list = MOVIES.filter(m =>
    m.t.toLowerCase().includes(q) &&
    m.r >= min &&
    (!selected.size || m.g.some(g => selected.has(g))) &&
    (!from || m.d >= from) && (!to || m.d <= to));
  const sort = $("sort").value;
  list.sort((a,b) => sort==="rating" ? b.r-a.r : sort==="new" ? b.d.localeCompare(a.d) : sort==="old" ? a.d.localeCompare(b.d) : a.t.localeCompare(b.t));
  $("count").textContent = `${list.length} of ${MOVIES.length} movies`;
  $("grid").innerHTML = list.length ? list.map(m => `
    <article class="card">
      <div class="main">
        <div class="poster" style="background:${posterColor(m.t)}">${esc(m.t)}</div>
        <div class="info"><p>${fmt(m.d)} · ${m.g.join(", ")}</p><p class="desc">${esc(m.s)}</p></div>
      </div>
      <div class="stub" aria-label="Rating ${m.r}">★ ${m.r.toFixed(1)}</div>
    </article>`).join("")
    : `<div class="empty"><strong>No movies match these filters.</strong><br>Lower the minimum rating, widen the dates, or clear a genre.</div>`;
}

allGenres.forEach(g => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.textContent = g; b.setAttribute("aria-pressed","false");
  b.onclick = () => { selected.has(g) ? selected.delete(g) : selected.add(g); b.setAttribute("aria-pressed", selected.has(g)); render(); };
  $("genres").appendChild(b);
});
["q","rating","from","to","sort"].forEach(id => $(id).addEventListener("input", () => { $("ratingOut").textContent = parseFloat($("rating").value).toFixed(1); render(); }));
$("reset").onclick = () => {
  $("filters").reset(); selected.clear();
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed","false"));
  $("ratingOut").textContent = "0.0"; render();
};
render();
