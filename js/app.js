/* ============================================================
   AlgoMaster — moteur de l'application
   ============================================================ */
(function(){
"use strict";

const $ = s => document.querySelector(s);
const main = $("#mainContent");
const DIFFS = {1:["Facile","b-d1"],2:["Moyen","b-d2"],3:["Difficile","b-d3"],4:["Piège examen","b-d4"]};
const TYPES = {qcm:"QCM",vf:"Vrai/Faux",multi:"Choix multiples",fill:"Réponse libre",match:"Associations"};
const QBYID = {}; QUESTIONS.forEach(q=>QBYID[q.id]=q);

/* ---------- progression (localStorage) ---------- */
let P;
function loadP(){ try{ P = JSON.parse(localStorage.getItem("algoMaster")||"null") }catch(e){ P=null }
  if(!P) P = {q:{}, exams:[], theme:"dark"};
  if(!P.q) P.q={}; if(!P.exams) P.exams=[];
}
function saveP(){ localStorage.setItem("algoMaster", JSON.stringify(P)); }
function record(qid, ok){
  const r = P.q[qid] || {a:0,c:0,last:null};
  r.a++; if(ok) r.c++; r.last = ok?1:0;
  P.q[qid]=r; saveP(); refreshSidebar();
}
function chapStats(ch){
  const qs = QUESTIONS.filter(q=>q.ch===ch);
  const seen = qs.filter(q=>P.q[q.id]);
  const ok = qs.filter(q=>P.q[q.id] && P.q[q.id].last===1);
  return {total:qs.length, seen:seen.length, ok:ok.length, pct: qs.length? Math.round(100*ok.length/qs.length):0};
}
function globalStats(){
  const seen = QUESTIONS.filter(q=>P.q[q.id]);
  const ok = QUESTIONS.filter(q=>P.q[q.id]&&P.q[q.id].last===1);
  let att=0, good=0;
  Object.values(P.q).forEach(r=>{att+=r.a; good+=r.c;});
  return {total:QUESTIONS.length, seen:seen.length, ok:ok.length, att, good,
          pct: Math.round(100*ok.length/QUESTIONS.length),
          rate: att? Math.round(100*good/att) : 0};
}

/* ---------- utilitaires ---------- */
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function norm(s){
  s = String(s).trim().replace(/−/g,"-");
  const neg = /^-\s*\d/.test(s); // préserver le signe d'un nombre négatif
  s = s.toLowerCase()
    .replace(/[àâä]/g,"a").replace(/[éèêë]/g,"e").replace(/[îï]/g,"i").replace(/[ôö]/g,"o").replace(/[ùûü]/g,"u")
    .replace(/[\s,;.:'’"()\[\]→\->–—]/g,"");
  return (neg?"-":"") + s;
}
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2200); }
function stripHtml(h){ const d=document.createElement("div"); d.innerHTML=h; return d.textContent||""; }
function diffBadge(d){ return `<span class="badge ${DIFFS[d][1]}">${DIFFS[d][0]}</span>`; }

/* ---------- navigation ---------- */
let CUR_VIEW = "dashboard";
window.go = function(view, arg){
  CUR_VIEW = view;
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active", n.dataset.view===view || n.dataset.view==="ch"+arg && view==="chapter"));
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0});
  if(view==="dashboard") return vDashboard();
  if(view==="chapter") return vChapter(arg);
  if(view==="schemas") return vSchemas(arg);
  if(view==="quiz-setup") return vQuizSetup();
  if(view==="exams") return vExams();
  if(view==="traps") return vTraps();
  if(view==="wrong") return vWrong();
  if(view==="express") return vExpress();
};

function refreshSidebar(){
  const g = globalStats();
  $("#globalScore").textContent = `🏆 ${g.ok}/${g.total}`;
  $("#sideProgressBar").style.width = g.pct+"%";
  $("#sideProgressTxt").textContent = `${g.pct}% du programme maîtrisé`;
  CHAPTERS.forEach(c=>{
    const el = document.querySelector(`[data-view="ch${c.id}"] .pct`);
    if(el) el.textContent = chapStats(c.id).pct+"%";
  });
}
function buildNav(){
  $("#navChapters").innerHTML = CHAPTERS.map(c=>
    `<a class="nav-item" data-view="ch${c.id}" onclick="go('chapter',${c.id})">${c.icon} ${c.title}<span class="pct"></span></a>`).join("");
}

/* ============================================================
   VUES
   ============================================================ */
function vDashboard(){
  const g = globalStats();
  const weakest = CHAPTERS.map(c=>({c, s:chapStats(c.id)})).sort((a,b)=>a.s.pct-b.s.pct)[0];
  main.innerHTML = `
  <div class="hero">
    <h1>⚡ Prêt pour l'examen d'Algorithmique Avancée ?</h1>
    <p>${QUESTIONS.length} questions générées à partir de <b>vos</b> supports : Cours 6 & 7, TD 6/7/9, exercices de révisions, TP ABR en C, Dijkstra & Bellman-Ford, algorithmes gloutons et programmation dynamique (TP 10).</p>
    <div class="row" style="margin-top:14px">
      <button class="btn" onclick="App.quickQuiz()">🎯 Quiz rapide (10 questions)</button>
      <button class="btn ghost" onclick="go('exams')">📝 Examen blanc</button>
      <button class="btn ghost" onclick="go('schemas')">🗺️ Schémas visuels</button>
      <button class="btn ghost" onclick="go('express')">⚡ Révision express</button>
    </div>
  </div>
  <div class="grid4">
    <div class="stat"><div class="num">${g.ok}</div><div class="lbl">questions maîtrisées</div></div>
    <div class="stat"><div class="num">${g.seen}</div><div class="lbl">questions tentées</div></div>
    <div class="stat"><div class="num">${g.rate}%</div><div class="lbl">taux de réussite</div></div>
    <div class="stat"><div class="num">${P.exams.length}</div><div class="lbl">examens blancs passés</div></div>
  </div>
  <h2 style="margin:22px 0 12px">📚 Chapitres</h2>
  <div class="grid2">
    ${CHAPTERS.map(c=>{const s=chapStats(c.id); return `
    <div class="card chap-card" onclick="go('chapter',${c.id})">
      <div class="row spread"><span class="icon">${c.icon}</span>${diffBadgeRange(c.id)}</div>
      <div class="title">${c.title}</div>
      <div class="src">${c.sources} — ${s.total} questions</div>
      <div class="bar ${s.pct===100?'ok':''}"><div style="width:${s.pct}%"></div></div>
      <div class="src">${s.ok}/${s.total} maîtrisées (${s.pct}%)</div>
    </div>`}).join("")}
  </div>
  ${g.seen>0 ? `<div class="card"><h2>🧭 Conseil de révision</h2>
    <p>Votre chapitre le plus fragile : <b>${weakest.c.icon} ${weakest.c.title}</b> (${weakest.s.pct}% maîtrisé).</p>
    <div class="row" style="margin-top:10px">
      <button class="btn small" onclick="App.startQuiz({ch:${weakest.c.id}, n:10, title:'Renforcement — ${weakest.c.title.replace(/'/g,"\\'")}'})">Travailler ce chapitre</button>
      <button class="btn small ghost" onclick="go('wrong')">Revoir mes erreurs</button>
    </div></div>`:""}
  <div class="card"><h2>💣 Zone à risques</h2>
    <p>Les <b>${QUESTIONS.filter(q=>q.diff===4).length} questions « piège examen »</b> reprennent les confusions qui coûtent le plus de points : conventions de hauteur, n−1 arêtes, doublons d'ABR, Dijkstra vs poids négatifs, glouton vs optimal…</p>
    <button class="btn small danger" style="margin-top:8px" onclick="go('traps')">Affronter les pièges</button>
  </div>`;
}
function diffBadgeRange(ch){
  const t=QUESTIONS.filter(q=>q.ch===ch&&q.diff===4).length;
  return `<span class="badge b-trap">💣 ${t} pièges</span>`;
}

function vChapter(id){
  const c = CHAPTERS.find(x=>x.id===id);
  const s = chapStats(id);
  const topics = c.topics.map(t=>{
    const qs = QUESTIONS.filter(q=>q.ch===id && q.topic===t);
    const ok = qs.filter(q=>P.q[q.id]&&P.q[q.id].last===1).length;
    return {t, n:qs.length, ok, pct: qs.length?Math.round(100*ok/qs.length):0};
  });
  main.innerHTML = `
  <div class="hero"><h1>${c.icon} ${c.title}</h1><p>${c.desc}</p>
    <p style="font-size:.8rem;color:var(--txt3);margin-top:6px">Sources : ${c.sources}</p>
    <div class="row" style="margin-top:14px">
      <button class="btn" onclick="App.startQuiz({ch:${id}, n:999, title:'Chapitre — ${c.title.replace(/'/g,"\\'")}'})">🎯 Tout le chapitre (${s.total} q.)</button>
      <button class="btn ghost" onclick="App.startQuiz({ch:${id}, n:10, title:'Quiz — ${c.title.replace(/'/g,"\\'")}'})">10 aléatoires</button>
      <button class="btn ghost" onclick="App.startQuiz({ch:${id}, diff:4, n:999, title:'Pièges — ${c.title.replace(/'/g,"\\'")}'})">💣 Pièges seuls</button>
      <button class="btn ghost" onclick="go('schemas',${id})">🗺️ Schémas (${SCHEMAS.filter(s=>s.ch===id).length})</button>
    </div>
  </div>
  <details class="acc" open><summary>📖 Fiche de révision complète</summary><div class="inner fiche">${c.fiche}</div></details>
  <div class="card"><h2>Sous-thèmes</h2>
    ${topics.map(tp=>`
    <div class="topic-row">
      <div><div class="tname">${tp.t}</div><div class="tcount">${tp.n} questions · ${tp.ok} maîtrisées</div></div>
      <div class="bar"><div style="width:${tp.pct}%"></div></div>
      <button class="btn small ghost" onclick="App.startQuiz({ch:${id}, topic:'${tp.t.replace(/'/g,"\\'")}', n:999, title:'${tp.t.replace(/'/g,"\\'")}'})">Réviser</button>
    </div>`).join("")}
  </div>
  <div class="card"><h2>🃏 Flashcards du chapitre</h2><p style="color:var(--txt2);font-size:.88rem;margin-bottom:12px">Cliquez pour retourner la carte.</p>
    <div class="grid3">${c.flash.map((f,i)=>flashHtml(f)).join("")}</div>
  </div>`;
}
function flashHtml(f){
  return `<div class="flash" onclick="this.classList.toggle('flip')"><div class="in">
    <div class="face front">${f.q}</div><div class="face back">${f.a}</div></div></div>`;
}

/* ---------- schémas visuels ---------- */
function vSchemas(chFilter){
  const list = chFilter ? SCHEMAS.filter(s=>s.ch===chFilter) : SCHEMAS;
  main.innerHTML = `
  <div class="hero"><h1>🗺️ Schémas visuels du cours</h1>
  <p>${SCHEMAS.length} schémas annotés, reconstruits à partir des exemples <b>exacts</b> de vos supports : graphes du cours 6, arbres du cours 7/TD 7/TP, Dijkstra & Bellman-Ford, Kruskal/Prim, activités du TD 9, tables de programmation dynamique du TP 10.</p></div>
  <div class="row" style="margin-bottom:18px">
    <button class="btn small ${!chFilter?'':'ghost'}" onclick="go('schemas')">Tous (${SCHEMAS.length})</button>
    ${CHAPTERS.map(c=>`<button class="btn small ${chFilter===c.id?'':'ghost'}" onclick="go('schemas',${c.id})">${c.icon} ${c.title.split(' ')[0]} (${SCHEMAS.filter(s=>s.ch===c.id).length})</button>`).join("")}
  </div>
  ${list.map(s=>{const c=CHAPTERS.find(x=>x.id===s.ch); return `
  <div class="card schema-card">
    <div class="row spread" style="margin-bottom:8px">
      <h2 style="margin:0">${s.title}</h2>
      <span class="badge b-topic">${c.icon} ${c.title}</span>
    </div>
    <div class="schema-body">${s.html||""}${s.legend||""}${s.table||""}</div>
    <div class="retenir">📌 <b>À retenir :</b> ${s.retenir}</div>
    <div class="row" style="margin-top:12px">
      <button class="btn small ghost" onclick="App.startQuiz({ch:${s.ch}, n:8, title:'Quiz — ${c.title.replace(/'/g,"\\'")}'})">🎯 M'entraîner sur ce thème</button>
    </div>
  </div>`}).join("")}`;
}

/* ---------- quiz personnalisé ---------- */
function vQuizSetup(){
  main.innerHTML = `
  <div class="hero"><h1>🎯 Quiz personnalisé</h1><p>Composez votre session : chapitres, difficulté, types de questions, mode chrono.</p></div>
  <div class="card">
    <h3>Chapitres</h3>
    <div class="row" id="qsChaps">${CHAPTERS.map(c=>`<label class="opt" style="flex-direction:row;width:auto"><input type="checkbox" value="${c.id}" checked><span class="key">✓</span>${c.icon} ${c.title}</label>`).join("")}</div>
    <h3>Difficulté</h3>
    <div class="row" id="qsDiffs">${[1,2,3,4].map(d=>`<label class="opt" style="width:auto"><input type="checkbox" value="${d}" checked><span class="key">✓</span>${DIFFS[d][0]}</label>`).join("")}</div>
    <h3>Types</h3>
    <div class="row" id="qsTypes">${Object.entries(TYPES).map(([k,v])=>`<label class="opt" style="width:auto"><input type="checkbox" value="${k}" checked><span class="key">✓</span>${v}</label>`).join("")}</div>
    <h3>Nombre de questions</h3>
    <div class="row">
      <select id="qsCount" class="fill-input" style="max-width:140px">
        <option value="10">10</option><option value="15">15</option><option value="20" selected>20</option><option value="30">30</option><option value="999">Toutes</option>
      </select>
      <label class="opt" style="width:auto"><input type="checkbox" id="qsTimed"><span class="key">⏱</span>Mode chrono (45 s / question, correction à la fin)</label>
    </div>
    <div style="margin-top:18px"><button class="btn" onclick="App.customQuiz()">Lancer le quiz →</button></div>
  </div>`;
  ["qsChaps","qsDiffs","qsTypes"].forEach(id=>{
    document.querySelectorAll(`#${id} .opt`).forEach(o=>{
      const i=o.querySelector("input");
      const sync=()=>o.classList.toggle("sel", i.checked);
      o.addEventListener("click",e=>{ if(e.target!==i){ i.checked=!i.checked; } sync(); });
      sync();
    });
  });
}

/* ---------- examens ---------- */
function vExams(){
  main.innerHTML = `
  <div class="hero"><h1>📝 Examens blancs</h1><p>Conditions réelles : chrono, pas de correction avant la fin, navigation libre entre les questions, possibilité de marquer une question pour y revenir.</p></div>
  ${MOCK_EXAMS.map(e=>{
    const hist = P.exams.filter(x=>x.examId===e.id);
    const best = hist.length? Math.max(...hist.map(x=>x.score)) : null;
    return `<div class="card"><div class="row spread">
      <div><h2>${e.title}</h2><p style="color:var(--txt2);font-size:.9rem">${e.desc}</p>
      <p style="font-size:.8rem;color:var(--txt3);margin-top:4px">⏱ ${e.minutes} min · ${e.ids.length} questions ${best!==null?`· 🏅 meilleur score : ${best}/${e.ids.length}`:""}</p></div>
      <button class="btn" onclick="App.startExam('${e.id}')">Commencer</button>
    </div></div>`;}).join("")}
  <div class="card"><h2>🎲 Examen aléatoire</h2>
    <p style="color:var(--txt2);font-size:.9rem">Tirage équilibré sur les 5 chapitres, toutes difficultés mélangées.</p>
    <div class="row" style="margin-top:10px">
      <select id="rndN" class="fill-input" style="max-width:170px">
        <option value="15">15 questions / 35 min</option>
        <option value="25" selected>25 questions / 60 min</option>
        <option value="40">40 questions / 90 min</option>
      </select>
      <button class="btn" onclick="App.randomExam()">Générer & démarrer</button>
    </div></div>
  ${P.exams.length? `<div class="card"><h2>Historique</h2>${P.exams.slice().reverse().map(x=>
    `<div class="topic-row"><div><div class="tname">${esc(x.title)}</div><div class="tcount">${new Date(x.date).toLocaleString("fr-FR")}</div></div>
     <span class="badge ${x.score/x.total>=0.5?'b-d1':'b-d4'}" style="margin-left:auto">${x.score}/${x.total}</span></div>`).join("")}</div>`:""}`;
}

function vTraps(){
  const traps = QUESTIONS.filter(q=>q.diff===4 || q.trap);
  main.innerHTML = `
  <div class="hero"><h1>💣 Les pièges du prof</h1>
  <p>${traps.length} questions construites sur les confusions classiques relevées dans VOS supports : conventions contradictoires (hauteur cours vs TP), inégalités strictes de <code>est_ABR</code>, n−1 arêtes, estimation vs fixation dans Dijkstra, distances négatives sans cycle négatif, glouton « qui a l'air optimal »…</p>
  <div class="row" style="margin-top:14px">
    <button class="btn danger" onclick="App.startQuiz({diff:4, n:999, title:'💣 Tous les pièges'})">Tous les pièges (${traps.length})</button>
    <button class="btn ghost" onclick="App.startQuiz({diff:4, n:10, title:'💣 10 pièges aléatoires'})">10 au hasard</button>
  </div></div>
  <div class="card"><h2>Les 10 réflexes anti-piège</h2><div class="fiche"><ul>
    <li><b>Longueur d'un chemin</b> = nombre d'arcs (graphe simple) mais somme des poids (graphe pondéré). Relisez l'énoncé.</li>
    <li><b>Arbre</b> : 2 propriétés parmi {connexe, acyclique, |A|=|S|−1} ⟹ la 3ᵉ. Impossible d'en avoir 2 sans la 3ᵉ.</li>
    <li><b>Hauteur</b> : convention cours (arêtes, racine=0) ≠ code du TP (nœuds). Citez votre convention.</li>
    <li><b>ABR</b> : vérifier chaque nœud contre TOUS ses ancêtres, pas seulement son père.</li>
    <li><b>est_ABR du TP</b> : inégalités strictes → les doublons sont rejetés ; <code>insertion_ABR</code> les ignore.</li>
    <li><b>Dijkstra</b> : une estimation peut diminuer tant que le sommet n'est PAS fixé ; jamais après. Poids négatifs ⇒ Dijkstra interdit.</li>
    <li><b>Bellman-Ford</b> : OPT(i,v) = « au plus i arcs » (pas « exactement ») ; cycle négatif détecté si la ligne n change encore.</li>
    <li><b>Distance négative ≠ cycle négatif</b> (le TD a des distances finales négatives ET aucun cycle négatif).</li>
    <li><b>Glouton</b> : « chaque étape optimale » n'implique PAS « total optimal » (sac à dos 18 vs 20, TSP 16 vs 13, monnaie 5 vs 2).</li>
    <li><b>LIS</b> : la réponse est max(L), pas L[dernier]. <b>Monnaie DP</b> : les indices viennent des pièces réelles.</li>
  </ul></div></div>`;
}

function vWrong(){
  const wrong = QUESTIONS.filter(q=>P.q[q.id] && P.q[q.id].last===0);
  main.innerHTML = `
  <div class="hero"><h1>🔁 Mes erreurs</h1><p>${wrong.length? `${wrong.length} questions ratées lors de votre dernière tentative. Les refaire jusqu'à les maîtriser est la façon la plus rentable de gagner des points.` : "Aucune erreur en attente — soit vous n'avez pas encore commencé, soit tout est maîtrisé. 👏"}</p>
  ${wrong.length?`<div class="row" style="margin-top:14px"><button class="btn" onclick="App.retryWrong()">Refaire mes ${wrong.length} erreurs</button></div>`:""}
  </div>
  ${wrong.map(q=>`<div class="sr-item" onclick="App.single('${q.id}')">
     <div class="sr-q">${esc(stripHtml(q.q)).slice(0,130)}…</div>
     <div class="sr-meta">${CHAPTERS.find(c=>c.id===q.ch).icon} ${CHAPTERS.find(c=>c.id===q.ch).title} · ${q.topic} · ${DIFFS[q.diff][0]}</div>
   </div>`).join("")}`;
}

function vExpress(){
  main.innerHTML = `
  <div class="hero"><h1>⚡ Révision express — la veille de l'examen</h1>
  <p>L'essentiel de chaque chapitre en fiches condensées + toutes les flashcards. Comptez 30–40 minutes pour tout balayer.</p></div>
  ${CHAPTERS.map(c=>`
    <details class="acc"><summary>${c.icon} ${c.title}</summary><div class="inner">
      <div class="fiche">${c.fiche}</div>
      <h3 style="margin:16px 0 10px;color:var(--acc)">Flashcards</h3>
      <div class="grid3">${c.flash.map(f=>flashHtml(f)).join("")}</div>
    </div></details>`).join("")}
  <div class="card"><h2>✅ Checklist finale</h2><div class="fiche"><ul>
    <li>Je sais dérouler <b>Dijkstra</b> en table (exemples 1 & 2 du cours) et reconstruire les chemins via les pères.</li>
    <li>Je sais remplir la table <b>Bellman-Ford</b> colonne par colonne et tester le cycle négatif.</li>
    <li>Je sais tracer <b>Kruskal ET Prim</b> sur le graphe du cours (MST = 39) et expliquer leur différence.</li>
    <li>Je sais dérouler les <b>3 gloutons du sac à dos</b> (10/14/18) et donner l'optimum (20).</li>
    <li>Je connais les <b>4 parcours d'arbre</b> et le coup du « infixé d'un ABR = trié ».</li>
    <li>Je sais écrire les récurrences : sac à dos DP, monnaie [1,3,4], LIS, escalier, Pascal, OPT(i,v).</li>
    <li>Je sais relire le <b>code C du TP</b> : taille, hauteur, est_ABR, insertion, suppression (3 cas), largeur (file).</li>
    <li>J'ai refait les <b>pièges</b> au moins une fois sans erreur.</li>
  </ul></div></div>`;
}

/* ============================================================
   SESSIONS (quiz & examens)
   ============================================================ */
let S = null; // session courante

const App = window.App = {

quickQuiz(){ App.startQuiz({n:10, title:"Quiz rapide"}); },

startQuiz(opt){
  let pool = QUESTIONS.filter(q=>
    (!opt.ch || q.ch===opt.ch) &&
    (!opt.topic || q.topic===opt.topic) &&
    (!opt.diff || q.diff===opt.diff || (opt.diff===4 && q.trap)));
  if(!pool.length) return toast("Aucune question pour ces critères");
  pool = shuffle(pool).slice(0, opt.n||10);
  S = {mode:"quiz", title:opt.title||"Quiz", qs:pool, i:0, answers:{}, done:{}, score:0};
  renderQuiz();
},

customQuiz(){
  const chs = [...document.querySelectorAll("#qsChaps input:checked")].map(i=>+i.value);
  const dfs = [...document.querySelectorAll("#qsDiffs input:checked")].map(i=>+i.value);
  const tps = [...document.querySelectorAll("#qsTypes input:checked")].map(i=>i.value);
  const n = +$("#qsCount").value;
  const timed = $("#qsTimed").checked;
  let pool = QUESTIONS.filter(q=>chs.includes(q.ch)&&dfs.includes(q.diff)&&tps.includes(q.type));
  if(!pool.length) return toast("Aucune question ne correspond à ces filtres");
  pool = shuffle(pool).slice(0,n);
  if(timed){
    S = {mode:"exam", title:"Quiz chrono", qs:pool, i:0, answers:{}, flags:{}, deadline:Date.now()+pool.length*45000, examId:null};
    renderExam(); startTimer();
  } else {
    S = {mode:"quiz", title:"Quiz personnalisé", qs:pool, i:0, answers:{}, done:{}, score:0};
    renderQuiz();
  }
},

retryWrong(){
  const wrong = QUESTIONS.filter(q=>P.q[q.id]&&P.q[q.id].last===0);
  if(!wrong.length) return toast("Rien à refaire !");
  S = {mode:"quiz", title:"🔁 Mes erreurs", qs:shuffle(wrong), i:0, answers:{}, done:{}, score:0};
  renderQuiz();
},

single(qid){
  const q=QBYID[qid]; if(!q) return;
  S = {mode:"quiz", title:"Question ciblée", qs:[q], i:0, answers:{}, done:{}, score:0};
  renderQuiz();
},

startExam(examId){
  const e = MOCK_EXAMS.find(x=>x.id===examId);
  const qs = e.ids.map(id=>QBYID[id]).filter(Boolean);
  S = {mode:"exam", title:e.title, qs, i:0, answers:{}, flags:{}, deadline:Date.now()+e.minutes*60000, examId};
  renderExam(); startTimer();
},

randomExam(){
  const n = +$("#rndN").value;
  const per = Math.floor(n/5), extra = n-per*5;
  let qs=[];
  CHAPTERS.forEach((c,idx)=>{
    const want = per + (idx<extra?1:0);
    qs = qs.concat(shuffle(QUESTIONS.filter(q=>q.ch===c.id)).slice(0,want));
  });
  qs = shuffle(qs);
  const mins = n<=15?35 : n<=25?60 : 90;
  S = {mode:"exam", title:`Examen aléatoire (${qs.length} q.)`, qs, i:0, answers:{}, flags:{}, deadline:Date.now()+mins*60000, examId:"random"};
  renderExam(); startTimer();
},

resetProgress(){
  if(confirm("Réinitialiser toute la progression (questions + historique d'examens) ?")){
    P={q:{},exams:[],theme:P.theme}; saveP(); refreshSidebar(); go("dashboard"); toast("Progression réinitialisée");
  }
}
};

/* ---------- rendu d'une question (commun) ---------- */
function questionHtml(q, idx, total, reviewAnswer){
  const ch = CHAPTERS.find(c=>c.id===q.ch);
  let body = "";
  if(q.type==="qcm"||q.type==="vf"){
    body = `<div class="opts">`+q.opts.map((o,i)=>
      `<div class="opt" data-i="${i}" onclick="UI.pick(${i})"><span class="key">${q.type==="vf"?(i===0?"V":"F"):String.fromCharCode(65+i)}</span><span>${o}</span></div>`).join("")+`</div>`;
  } else if(q.type==="multi"){
    body = `<p style="font-size:.82rem;color:var(--txt3);margin-bottom:8px">Sélectionnez TOUTES les bonnes réponses puis validez.</p><div class="opts">`+q.opts.map((o,i)=>
      `<div class="opt" data-i="${i}" onclick="UI.toggle(${i})"><span class="key">${String.fromCharCode(65+i)}</span><span>${o}</span></div>`).join("")+`</div>`;
  } else if(q.type==="fill"){
    body = `<input class="fill-input" id="fillIn" placeholder="${q.placeholder||'votre réponse'}" autocomplete="off"
            onkeydown="if(event.key==='Enter')UI.validate()">`;
  } else if(q.type==="match"){
    body = q.left.map((l,i)=>`<div class="match-row"><div class="mleft">${l}</div>
      <select data-mi="${i}"><option value="">— choisir —</option>${q.right.map((r,j)=>`<option value="${j}">${esc(stripHtml(r)).slice(0,70)}</option>`).join("")}</select></div>`).join("");
  }
  return `<div class="qcard">
    <div class="qmeta">
      <span class="badge b-topic">${ch.icon} ${ch.title}</span>
      <span class="badge b-topic">${q.topic}</span>
      <span class="badge b-type">${TYPES[q.type]}</span>
      ${diffBadge(q.diff)}
      ${q.trap||q.diff===4?'<span class="badge b-trap">💣 piège</span>':""}
      <span style="margin-left:auto;font-size:.78rem;color:var(--txt3)">${idx+1} / ${total}</span>
    </div>
    <div class="qtext">${q.q}</div>
    ${body}
    <div id="expZone"></div>
    <div class="quiz-actions" id="qActions"></div>
    <div class="kbd-hint">Raccourcis : <kbd>1</kbd>–<kbd>9</kbd> choisir · <kbd>Entrée</kbd> valider / suivant</div>
  </div>`;
}

function isCorrect(q, ans){
  if(ans===undefined||ans===null) return false;
  if(q.type==="qcm"||q.type==="vf") return ans===q.ans;
  if(q.type==="multi"){
    const a=(ans||[]).slice().sort().join(","), b=q.ans.slice().sort().join(",");
    return a===b && (ans||[]).length>0;
  }
  if(q.type==="fill"){
    const n=norm(ans);
    return q.accept.some(x=>norm(x)===n) && n.length>0;
  }
  if(q.type==="match") return q.ans.every((v,i)=>ans[i]===v);
  return false;
}
function correctAnswerText(q){
  if(q.type==="qcm"||q.type==="vf") return q.opts[q.ans];
  if(q.type==="multi") return q.ans.map(i=>q.opts[i]).join(" · ");
  if(q.type==="fill") return q.ans;
  if(q.type==="match") return q.left.map((l,i)=>`${esc(stripHtml(l))} → ${esc(stripHtml(q.right[q.ans[i]]))}`).join("<br>");
  return "";
}

/* ---------- mode QUIZ (correction immédiate) ---------- */
function renderQuiz(){
  const q = S.qs[S.i];
  main.innerHTML = `
  <div class="quiz-head">
    <button class="btn small ghost" onclick="UI.quitQuiz()">✕ Quitter</button>
    <b>${esc(S.title)}</b>
    <div class="bar"><div style="width:${Math.round(100*S.i/S.qs.length)}%"></div></div>
    <span class="badge b-type">Score : ${S.score}/${Object.keys(S.done).length}</span>
  </div>
  ${questionHtml(q, S.i, S.qs.length)}`;
  S.sel = (q.type==="multi")? [] : null;
  $("#qActions").innerHTML = `<button class="btn" onclick="UI.validate()">Valider</button>`;
  if(q.type==="fill") setTimeout(()=>{const f=$("#fillIn"); if(f) f.focus();},50);
}

const UI = window.UI = {
pick(i){
  if(S.locked) return;
  S.sel = i;
  document.querySelectorAll(".opt").forEach(o=>o.classList.toggle("sel", +o.dataset.i===i));
},
toggle(i){
  if(S.locked) return;
  const k = S.sel.indexOf(i);
  if(k>=0) S.sel.splice(k,1); else S.sel.push(i);
  document.querySelectorAll(".opt").forEach(o=>o.classList.toggle("sel", S.sel.includes(+o.dataset.i)));
},
getAnswer(q){
  if(q.type==="fill"){ const f=$("#fillIn"); return f? f.value : ""; }
  if(q.type==="match") return [...document.querySelectorAll("[data-mi]")].map(s=>s.value===""?-1:+s.value);
  return S.sel;
},
validate(){
  if(S.mode!=="quiz" || S.locked) return;
  const q = S.qs[S.i];
  const ans = UI.getAnswer(q);
  if(q.type==="qcm"||q.type==="vf"){ if(ans===null) return toast("Choisissez une réponse"); }
  if(q.type==="multi" && (!ans || !ans.length)) return toast("Cochez au moins une réponse");
  if(q.type==="fill" && !norm(ans)) return toast("Saisissez une réponse");
  if(q.type==="match" && ans.includes(-1)) return toast("Complétez toutes les associations");
  const ok = isCorrect(q, ans);
  S.locked = true; S.done[q.id]=ok; if(ok) S.score++;
  record(q.id, ok);
  revealCorrection(q, ans, ok);
  const last = S.i===S.qs.length-1;
  $("#qActions").innerHTML = `<button class="btn ${ok?'okbtn':''}" onclick="UI.next()">${last?"Voir le bilan →":"Question suivante →"}</button>`;
},
next(){
  if(S.mode!=="quiz") return;
  S.locked=false;
  if(S.i===S.qs.length-1) return quizSummary();
  S.i++; renderQuiz();
},
quitQuiz(){ if(confirm("Quitter cette session ?")){ S=null; go("dashboard"); } },

/* exam navigation */
saveExamAnswer(){
  const q=S.qs[S.i]; const a=UI.getAnswer(q);
  if(a!==null && a!==undefined && !(q.type==="multi"&&!a.length) && !(q.type==="fill"&&!norm(a)) && !(q.type==="match"&&a.includes(-1)))
    S.answers[q.id]=a;
  else delete S.answers[q.id];
},
examGoto(i){ UI.saveExamAnswer(); S.i=i; renderExam(); },
examFlag(){ S.flags[S.qs[S.i].id]=!S.flags[S.qs[S.i].id]; renderExam(); },
examPrev(){ UI.examGoto(Math.max(0,S.i-1)); },
examNext(){ UI.examGoto(Math.min(S.qs.length-1,S.i+1)); },
submitExam(){ UI.saveExamAnswer();
  const blank = S.qs.filter(q=>!(q.id in S.answers)).length;
  if(blank && !confirm(`${blank} question(s) sans réponse. Rendre quand même ?`)) return;
  finishExam();
}
};

function revealCorrection(q, ans, ok){
  if(q.type==="qcm"||q.type==="vf"||q.type==="multi"){
    const goodSet = (q.type==="multi")? q.ans : [q.ans];
    const pickSet = (q.type==="multi")? ans : [ans];
    document.querySelectorAll(".opt").forEach(o=>{
      const i=+o.dataset.i;
      if(goodSet.includes(i)) o.classList.add("correct");
      else if(pickSet.includes(i)) o.classList.add("wrong");
      else o.classList.add("dim");
      o.classList.remove("sel");
    });
  }
  if(q.type==="fill"){ const f=$("#fillIn"); f.disabled=true; f.classList.add(ok?"correct":"wrong"); }
  if(q.type==="match"){
    document.querySelectorAll("[data-mi]").forEach((s,i)=>{ s.disabled=true; s.classList.add(+s.value===q.ans[i]?"correct":"wrong"); });
  }
  $("#expZone").innerHTML = `<div class="exp ${ok?'good':'bad'}">
    <div class="verdict ${ok?'ok':'ko'}">${ok?"✔ Bonne réponse !":"✘ Mauvaise réponse"}</div>
    ${!ok? `<div class="why"><b>Réponse attendue :</b> ${correctAnswerText(q)}</div>`:""}
    ${q.exp}
  </div>`;
  $("#expZone").scrollIntoView({behavior:"smooth", block:"nearest"});
}

function quizSummary(){
  const total=S.qs.length, sc=S.score, pct=Math.round(100*sc/total);
  const wrong = S.qs.filter(q=>!S.done[q.id]);
  main.innerHTML = `
  <div class="card" style="text-align:center">
    <h2>Bilan — ${esc(S.title)}</h2>
    ${ring(pct, sc+"/"+total)}
    <p style="margin-top:10px;color:var(--txt2)">${pct>=80?"Excellent ! Vous tenez ce sujet. 🎉": pct>=50?"Bonne base — retravaillez les questions ratées ci-dessous.":"Courage : relisez la fiche du chapitre puis refaites ce quiz."}</p>
    <div class="row" style="justify-content:center;margin-top:14px">
      ${wrong.length?`<button class="btn" onclick="App.startQuizFromIds(${JSON.stringify(wrong.map(q=>q.id)).replace(/"/g,"&quot;")},'Refaire mes erreurs')">🔁 Refaire les ${wrong.length} erreurs</button>`:""}
      <button class="btn ghost" onclick="go('dashboard')">Tableau de bord</button>
    </div>
  </div>
  ${wrong.length?`<div class="card"><h3>Questions à revoir</h3>${wrong.map(q=>`
    <div class="sr-item" onclick="App.single('${q.id}')"><div class="sr-q">${esc(stripHtml(q.q)).slice(0,120)}…</div>
    <div class="sr-meta">${q.topic} · ${DIFFS[q.diff][0]}</div></div>`).join("")}</div>`:""}`;
  S=null;
}
App.startQuizFromIds = function(ids, title){
  S={mode:"quiz", title, qs:shuffle(ids.map(id=>QBYID[id])), i:0, answers:{}, done:{}, score:0};
  renderQuiz();
};

function ring(pct, label){
  const r=62, c=2*Math.PI*r, off=c*(1-pct/100);
  const col = pct>=80?"var(--ok)": pct>=50?"var(--warn)":"var(--ko)";
  return `<div class="score-ring"><svg width="150" height="150">
    <circle cx="75" cy="75" r="${r}" fill="none" stroke="var(--card2)" stroke-width="13"/>
    <circle cx="75" cy="75" r="${r}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg>
    <div class="val">${label}<small>${pct}%</small></div></div>`;
}

/* ---------- mode EXAMEN ---------- */
let timerInt=null;
function startTimer(){
  clearInterval(timerInt);
  timerInt = setInterval(()=>{
    if(!S || S.mode!=="exam"){ clearInterval(timerInt); return; }
    const left = S.deadline - Date.now();
    const el = $("#examTimer");
    if(el){
      const m=Math.max(0,Math.floor(left/60000)), s=Math.max(0,Math.floor(left%60000/1000));
      el.textContent = `⏱ ${m}:${String(s).padStart(2,"0")}`;
      el.classList.toggle("low", left<5*60000);
    }
    if(left<=0){ clearInterval(timerInt); toast("⏰ Temps écoulé !"); finishExam(); }
  }, 500);
}

function renderExam(){
  const q = S.qs[S.i];
  main.innerHTML = `
  <div class="quiz-head">
    <b>${esc(S.title)}</b>
    <span class="timer" id="examTimer">⏱ --:--</span>
    <span class="badge b-type">${Object.keys(S.answers).length}/${S.qs.length} répondues</span>
    <button class="btn small danger" style="margin-left:auto" onclick="UI.submitExam()">Rendre la copie</button>
  </div>
  <div class="exam-nav">${S.qs.map((x,i)=>`<button class="${i===S.i?'current ':''}${x.id in S.answers?'answered ':''}${S.flags[x.id]?'flagged':''}" onclick="UI.examGoto(${i})">${i+1}</button>`).join("")}</div>
  ${questionHtml(q, S.i, S.qs.length)}`;
  // restaurer la réponse sauvegardée
  const saved = S.answers[q.id];
  S.sel = (q.type==="multi") ? (Array.isArray(saved)?saved.slice():[]) : (saved!==undefined && typeof saved==="number" ? saved : null);
  if(q.type==="qcm"||q.type==="vf"){ if(typeof saved==="number") document.querySelectorAll(".opt").forEach(o=>o.classList.toggle("sel",+o.dataset.i===saved)); }
  if(q.type==="multi" && Array.isArray(saved)) document.querySelectorAll(".opt").forEach(o=>o.classList.toggle("sel",saved.includes(+o.dataset.i)));
  if(q.type==="fill" && typeof saved==="string"){ $("#fillIn").value=saved; }
  if(q.type==="match" && Array.isArray(saved)) document.querySelectorAll("[data-mi]").forEach((s,i)=>{ if(saved[i]>=0) s.value=saved[i]; });
  $("#qActions").innerHTML = `
    <button class="btn ghost" onclick="UI.examPrev()" ${S.i===0?"disabled":""}>← Précédente</button>
    <button class="btn ghost" onclick="UI.examFlag()">${S.flags[q.id]?"🚩 Démarquer":"🏳 Marquer"}</button>
    <button class="btn" onclick="UI.examNext()" ${S.i===S.qs.length-1?"disabled":""}>Suivante →</button>`;
  const hint = document.querySelector(".kbd-hint");
  if(hint) hint.innerHTML = `Mode examen : pas de correction avant la remise. <kbd>←</kbd>/<kbd>→</kbd> naviguer.`;
}

function finishExam(){
  clearInterval(timerInt);
  UI.saveExamAnswer && S && UI.saveExamAnswer();
  const results = S.qs.map(q=>{
    const ans = S.answers[q.id];
    const ok = isCorrect(q, ans);
    record(q.id, ok);
    return {q, ans, ok};
  });
  const sc = results.filter(r=>r.ok).length;
  P.exams.push({examId:S.examId, title:S.title, date:Date.now(), score:sc, total:S.qs.length});
  saveP();
  const pct = Math.round(100*sc/S.qs.length);
  main.innerHTML = `
  <div class="card" style="text-align:center">
    <h2>Résultat — ${esc(S.title)}</h2>
    ${ring(pct, sc+"/"+S.qs.length)}
    <p style="margin-top:10px;color:var(--txt2)">${pct>=80?"Niveau examen validé. 🎉": pct>=50?"Vous y êtes presque : analysez chaque correction ci-dessous.":"Reprenez les fiches puis retentez : la progression vient vite."}</p>
    <div class="row" style="justify-content:center;margin-top:12px">
      <button class="btn ghost" onclick="go('exams')">← Examens</button>
      <button class="btn ghost" onclick="go('dashboard')">Tableau de bord</button>
    </div>
  </div>
  <h2 style="margin:18px 0 10px">Correction détaillée</h2>
  <div class="exam-nav">${results.map((r,i)=>`<button class="${r.ok?'res-ok':'res-ko'}" onclick="document.getElementById('corr${i}').scrollIntoView({behavior:'smooth'})">${i+1}</button>`).join("")}</div>
  ${results.map((r,i)=>correctionCard(r,i)).join("")}`;
  S=null;
}

function correctionCard(r,i){
  const q=r.q;
  let userTxt = "<i>— sans réponse —</i>";
  if(r.ans!==undefined){
    if(q.type==="qcm"||q.type==="vf") userTxt=q.opts[r.ans];
    else if(q.type==="multi") userTxt=(r.ans||[]).map(x=>q.opts[x]).join(" · ")||"<i>—</i>";
    else if(q.type==="fill") userTxt=esc(r.ans);
    else if(q.type==="match") userTxt=q.left.map((l,k)=>`${esc(stripHtml(l))} → ${r.ans[k]>=0?esc(stripHtml(q.right[r.ans[k]])):"—"}`).join("<br>");
  }
  return `<div class="qcard" id="corr${i}" style="margin-bottom:14px">
    <div class="qmeta"><span class="badge ${r.ok?'b-d1':'b-d4'}">${r.ok?"✔ Correct":"✘ Incorrect"}</span>
      <span class="badge b-topic">${q.topic}</span>${diffBadge(q.diff)}
      <span style="margin-left:auto;font-size:.78rem;color:var(--txt3)">Question ${i+1}</span></div>
    <div class="qtext">${q.q}</div>
    <div class="exp ${r.ok?'good':'bad'}">
      <div class="why"><b>Votre réponse :</b> ${userTxt}</div>
      ${!r.ok?`<div class="why"><b>Réponse attendue :</b> ${correctAnswerText(q)}</div>`:""}
      ${q.exp}
    </div></div>`;
}

/* ---------- recherche ---------- */
function doSearch(txt){
  const t = norm(txt);
  if(t.length<2){ go("dashboard"); return; }
  const res = QUESTIONS.filter(q=>{
    return norm(stripHtml(q.q)).includes(t) || norm(q.topic).includes(t) ||
           norm(stripHtml(q.exp||"")).includes(t) || norm(CHAPTERS.find(c=>c.id===q.ch).title).includes(t);
  }).slice(0,40);
  main.innerHTML = `
  <div class="hero"><h1>🔍 Recherche : « ${esc(txt)} »</h1><p>${res.length} question(s) trouvée(s)${res.length===40?" (40 premières affichées)":""}.</p>
  ${res.length?`<div class="row" style="margin-top:12px"><button class="btn" onclick="App.startQuizFromIds(${JSON.stringify(res.map(q=>q.id)).replace(/"/g,"&quot;")},'Quiz — ${esc(txt).replace(/'/g,"\\'")}')">Lancer un quiz sur ces résultats</button></div>`:""}
  </div>
  ${res.map(q=>{const c=CHAPTERS.find(x=>x.id===q.ch); return `
  <div class="sr-item" onclick="App.single('${q.id}')">
    <div class="sr-q">${esc(stripHtml(q.q)).slice(0,140)}…</div>
    <div class="sr-meta">${c.icon} ${c.title} · ${q.topic} · ${DIFFS[q.diff][0]} · ${TYPES[q.type]}</div>
  </div>`}).join("") || `<div class="empty">Aucun résultat. Essayez : « Dijkstra », « ABR », « glouton », « LIS », « Kruskal », « matrice »…</div>`}`;
}

/* ---------- clavier ---------- */
document.addEventListener("keydown", e=>{
  if(!S) return;
  if(e.target.tagName==="INPUT"||e.target.tagName==="SELECT"){
    if(e.key==="Enter" && S.mode==="quiz" && !S.locked) return; // géré par l'input
    else if(e.key!=="Enter") return;
  }
  const q=S.qs[S.i];
  if(S.mode==="quiz"){
    if(/^[1-9]$/.test(e.key) && (q.type==="qcm"||q.type==="vf"||q.type==="multi") && !S.locked){
      const i=+e.key-1; if(i<q.opts.length){ q.type==="multi"?UI.toggle(i):UI.pick(i); }
    }
    if(e.key==="Enter"){ S.locked? UI.next() : UI.validate(); }
  } else if(S.mode==="exam"){
    if(e.key==="ArrowLeft") UI.examPrev();
    if(e.key==="ArrowRight") UI.examNext();
    if(/^[1-9]$/.test(e.key) && (q.type==="qcm"||q.type==="vf"||q.type==="multi") && document.activeElement.tagName!=="INPUT"){
      const i=+e.key-1; if(i<q.opts.length){ q.type==="multi"?UI.toggle(i):UI.pick(i); UI.saveExamAnswer(); renderExamNavOnly(); }
    }
  }
});
function renderExamNavOnly(){
  const nav=document.querySelector(".exam-nav"); if(!nav||!S) return;
  nav.innerHTML = S.qs.map((x,i)=>`<button class="${i===S.i?'current ':''}${x.id in S.answers?'answered ':''}${S.flags[x.id]?'flagged':''}" onclick="UI.examGoto(${i})">${i+1}</button>`).join("");
}

/* ---------- thème, burger, recherche, init ---------- */
$("#themeBtn").addEventListener("click", ()=>{
  const cur = document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme = cur;
  $("#themeBtn").textContent = cur==="dark"?"🌙":"☀️";
  P.theme=cur; saveP();
});
$("#burgerBtn").addEventListener("click", ()=>$("#sidebar").classList.toggle("open"));
let searchTimer=null;
$("#searchInput").addEventListener("input", e=>{
  clearTimeout(searchTimer);
  const v=e.target.value;
  searchTimer=setTimeout(()=>{ if(v.trim().length>=2) doSearch(v.trim()); }, 350);
});
$("#searchInput").addEventListener("keydown", e=>{ if(e.key==="Enter") doSearch(e.target.value.trim()); });

loadP();
document.documentElement.dataset.theme = P.theme||"dark";
$("#themeBtn").textContent = (P.theme||"dark")==="dark"?"🌙":"☀️";
buildNav();
refreshSidebar();
go("dashboard");
})();
