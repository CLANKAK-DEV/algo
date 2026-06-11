/* ============================================================
   AlgoMaster — Schémas visuels PROPRES
   Système de dessin cohérent : flèches ajustées au bord des
   nœuds, poids dans des "pastilles" qui coupent le trait,
   espacement généreux, légendes. Données = exemples EXACTS
   des supports (Cours 6/7, TD 6/7/9, TP ABR, PlusCourtChemin,
   Algorithmes gloutons, Programmation dynamique, TP 10).
   ============================================================ */
(function(){
const C={line:"#9aa7c7", blue:"#7c8cff", green:"#10b981", red:"#f43f5e", orange:"#f59e0b", cyan:"#38bdf8", violet:"#a78bfa", gray:"#8b96b8"};
const F={base:"rgba(124,140,255,.16)", green:"rgba(16,185,129,.18)", orange:"rgba(245,158,11,.20)", cyan:"rgba(56,189,248,.18)", red:"rgba(244,63,94,.16)", violet:"rgba(167,139,250,.18)", dim:"rgba(139,150,184,.10)"};
const STROKE={base:C.blue, green:C.green, orange:C.orange, cyan:C.cyan, red:C.red, violet:C.violet, dim:C.gray};
const R=20;

const DEFS=`<defs>
<marker id="mk" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse"><path d="M0,0L9,4.5L0,9z" fill="${C.line}"/></marker>
<marker id="mkg" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse"><path d="M0,0L9,4.5L0,9z" fill="${C.green}"/></marker>
<marker id="mkr" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse"><path d="M0,0L9,4.5L0,9z" fill="${C.red}"/></marker>
<marker id="mko" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse"><path d="M0,0L9,4.5L0,9z" fill="${C.orange}"/></marker></defs>`;
const SVG=(vb,body)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="cln">${DEFS}${body}</svg>`;

function nd(p,label,o){o=o||{};const st=o.c||STROKE[o.s||"base"];const fl=F[o.s||"base"];const r=o.r||R;
  let s=`<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fl}" stroke="${st}" stroke-width="2.2"/><text x="${p.x}" y="${p.y+5}" text-anchor="middle" class="nl">${label}</text>`;
  if(o.top) s+=`<text x="${p.x}" y="${p.y-r-9}" text-anchor="middle" class="tag" fill="${st}">${o.top}</text>`;
  if(o.bot) s+=`<text x="${p.x}" y="${p.y+r+18}" text-anchor="middle" class="tag" fill="${st}">${o.bot}</text>`;
  if(o.order!==undefined) s+=badge({x:p.x+r-3,y:p.y-r+3},o.order,o.oc||C.green,9);
  return s;}

function mkId(col){return col===C.green?"mkg":col===C.red?"mkr":col===C.orange?"mko":"mk";}
function pill(x,y,t,col){const wd=String(t).length*7.5+13;
  return `<rect x="${x-wd/2}" y="${y-11}" width="${wd}" height="22" rx="7" class="pill-bg" stroke="${col||C.gray}" stroke-width="1.4"/><text x="${x}" y="${y+4.5}" text-anchor="middle" class="wl" fill="${col||'currentColor'}">${t}</text>`;}
function badge(p,n,col,r){r=r||11;return `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${col||C.green}"/><text x="${p.x}" y="${p.y+4}" text-anchor="middle" class="bdg">${n}</text>`;}

/* arête : a,b points ; o={c,w,dir,dash,lbl,lc,curve, ra,rb} */
function eg(a,b,o){o=o||{};const ra=o.ra===undefined?R:o.ra, rb=o.rb===undefined?R:o.rb;
  let dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, px=-uy, py=ux;
  const col=o.c||C.line, w=o.w||2, k=o.curve||0;
  const sx=a.x+ux*ra, sy=a.y+uy*ra, ex=b.x-ux*rb, ey=b.y-uy*rb;
  let path, mx, my;
  if(k){const cx=(a.x+b.x)/2+px*k, cy=(a.y+b.y)/2+py*k;
    path=`<path d="M${sx},${sy} Q${cx},${cy} ${ex},${ey}" fill="none" stroke="${col}" stroke-width="${w}" ${o.dash?'stroke-dasharray="6,5"':''} ${o.dir?`marker-end="url(#${mkId(col)})"`:''}/>`;
    mx=0.25*sx+0.5*cx+0.25*ex; my=0.25*sy+0.5*cy+0.25*ey;
  }else{
    path=`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="${w}" ${o.dash?'stroke-dasharray="6,5"':''} ${o.dir?`marker-end="url(#${mkId(col)})"`:''}/>`;
    mx=(sx+ex)/2; my=(sy+ey)/2;
  }
  let s=path;
  if(o.lbl!==undefined) s+=pill(mx+(o.lx||0), my+(o.ly||0), o.lbl, o.lc||(col===C.line?C.orange:col));
  return s;}

function loop(p,lbl){const cx=p.x+R+4, cy=p.y-R-4;
  return `<path d="M${p.x+14},${p.y-14} A14,14 0 1 1 ${p.x+18},${p.y-4}" fill="none" stroke="${C.line}" stroke-width="2" marker-end="url(#mk)"/>`+
         (lbl?pill(cx+8,cy-8,lbl,C.gray):'');}

const leg=items=>`<div class="sg-legend">${items.map(i=>`<span><i style="background:${i.c}"></i>${i.t}</span>`).join("")}</div>`;

/* ---- arbre compact réutilisable (cours 7) ---- */
function c7tree(orders,col,title,seq){
  const P={A:{x:140,y:42},B:{x:74,y:108},C:{x:206,y:108},D:{x:36,y:174},E:{x:112,y:174},Fn:{x:170,y:174},G:{x:244,y:174},H:{x:80,y:240},I:{x:140,y:240}};
  const ids=["A","B","C","D","E","Fn","G","H","I"], lbl={A:"A",B:"B",C:"C",D:"D",E:"E",Fn:"F",G:"G",H:"H",I:"I"};
  const E=[["A","B"],["A","C"],["B","D"],["B","E"],["E","H"],["E","I"],["C","Fn"],["C","G"]];
  let b=E.map(e=>eg(P[e[0]],P[e[1]],{c:C.line,w:1.8,ra:17,rb:17})).join("");
  ids.forEach((id,i)=>{b+=nd(P[id],lbl[id],{r:17,order:orders[i],oc:col});});
  return `<div class="sg-cell"><div class="sg-cap" style="color:${col}">${title}</div>${SVG("0 0 280 268",b)}<div class="sg-seq" style="color:${col}">${seq}</div></div>`;
}

window.SCHEMAS=[

/* ============ CHAPITRE 1 — GRAPHES ============ */
{ch:1,id:"S01",title:"Degrés dans le graphe orienté du cours 6",
html:(function(){const P={1:{x:90,y:70},2:{x:250,y:70},3:{x:420,y:70},4:{x:90,y:220},5:{x:250,y:220},6:{x:420,y:220}};
let b=eg(P[1],P[2],{dir:1});
b+=loop(P[2],"(2,2)");
b+=eg(P[2],P[4],{dir:1})+eg(P[2],P[5],{dir:1});
b+=eg(P[4],P[1],{dir:1});
b+=eg(P[4],P[5],{dir:1,curve:22})+eg(P[5],P[4],{dir:1,curve:22});
b+=eg(P[6],P[3],{dir:1});
b+=nd(P[1],"1")+nd(P[2],"2",{s:"orange"})+nd(P[3],"3")+nd(P[4],"4")+nd(P[5],"5")+nd(P[6],"6");
return SVG("0 0 510 270",b);})(),
retenir:`Degré (orienté) = sortant + entrant. La boucle (2,2) compte dans LES DEUX pour le sommet 2 → sortant {(2,2),(2,4),(2,5)}=3, entrant {(1,2),(2,2)}=2, soit degré 5. Oublier la boucle est l'erreur n°1 du TD 6. Vérifiez chaque arc dans la liste (1,2)(2,2)(2,4)(2,5)(4,1)(4,5)(5,4)(6,3).`,
table:`<table><tr><th>Sommet</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><th>sortant</th><td>1</td><td>3</td><td>0</td><td>2</td><td>1</td><td>1</td></tr>
<tr><th>entrant</th><td>1</td><td>2</td><td>1</td><td>2</td><td>2</td><td>0</td></tr>
<tr><th>total</th><td>2</td><td style="color:var(--warn)"><b>5</b></td><td>1</td><td>4</td><td>3</td><td>1</td></tr></table>`},

{ch:1,id:"S02",title:"Composantes connexes (graphe non orienté du cours)",
html:(function(){const P={1:{x:90,y:70},2:{x:250,y:70},3:{x:420,y:70},4:{x:90,y:220},5:{x:250,y:220},6:{x:420,y:220}};
let b=eg(P[1],P[2],{c:C.green,w:2.4})+eg(P[1],P[5],{c:C.green,w:2.4})+eg(P[2],P[5],{c:C.green,w:2.4})+eg(P[3],P[6],{c:C.cyan,w:2.4});
b+=nd(P[1],"1",{s:"green"})+nd(P[2],"2",{s:"green"})+nd(P[5],"5",{s:"green"})+nd(P[3],"3",{s:"cyan"})+nd(P[6],"6",{s:"cyan"})+nd(P[4],"4",{s:"orange"});
return SVG("0 0 510 270",b);})(),
legend:leg([{c:C.green,t:"{1, 2, 5}"},{c:C.cyan,t:"{3, 6}"},{c:C.orange,t:"{4} — isolé"}]),
retenir:`3 composantes connexes : {1,2,5}, {3,6}, {4} (réponse du cours 6). Une composante = classe de « est accessible à partir de ». Un sommet isolé (degré 0) forme TOUJOURS sa propre composante. Le graphe n'est donc pas connexe.`},

{ch:1,id:"S03",title:"Composantes FORTEMENT connexes — l'accessibilité doit être mutuelle",
html:(function(){const P={1:{x:90,y:70},2:{x:250,y:70},3:{x:420,y:70},4:{x:90,y:220},5:{x:250,y:220},6:{x:420,y:220}};
let b=eg(P[1],P[2],{dir:1,c:C.green,w:2.6});
b+=loop(P[2]);
b+=eg(P[2],P[4],{dir:1,c:C.green,w:2.6})+eg(P[2],P[5],{dir:1});
b+=eg(P[4],P[1],{dir:1,c:C.green,w:2.6});
b+=eg(P[4],P[5],{dir:1,curve:22,c:C.green,w:2.6})+eg(P[5],P[4],{dir:1,curve:22,c:C.green,w:2.6});
b+=eg(P[6],P[3],{dir:1,c:C.red,w:2.4,lbl:"aller sans retour",lc:C.red});
b+=nd(P[1],"1",{s:"green"})+nd(P[2],"2",{s:"green"})+nd(P[4],"4",{s:"green"})+nd(P[5],"5",{s:"green"})+nd(P[3],"3",{s:"orange"})+nd(P[6],"6",{s:"violet"});
return SVG("0 0 510 270",b);})(),
legend:leg([{c:C.green,t:"CFC {1,2,4,5} : circuits 1→2→4→1 et 4↔5"},{c:C.orange,t:"{3}"},{c:C.violet,t:"{6}"}]),
retenir:`CFC = accessibilité MUTUELLE. {1,2,4,5} tient grâce aux circuits 1→2→4→1 et 4↔5. L'arc 6→3 seul ne fusionne rien : il manque le retour 3→6 (3 n'a aucun arc sortant). Résultat : {1,2,4,5}, {3}, {6}. La boucle (2,2) n'influence pas la connexité.`},

{ch:1,id:"S04",title:"Adjacence (n×n) contre incidence (n×m)",
html:(function(){const P={1:{x:55,y:55},2:{x:175,y:55},4:{x:55,y:165},5:{x:175,y:165}};
let b=eg(P[1],P[2],{dir:1})+eg(P[2],P[4],{dir:1})+eg(P[2],P[5],{dir:1})+eg(P[4],P[1],{dir:1})+eg(P[4],P[5],{dir:1,curve:16})+eg(P[5],P[4],{dir:1,curve:16});
b+=nd(P[1],"1",{r:17})+nd(P[2],"2",{r:17})+nd(P[4],"4",{r:17})+nd(P[5],"5",{r:17});
return `<div class="sg-row"><div style="flex:0 0 230px">${SVG("0 0 230 230",b)}<div class="sg-cap" style="color:var(--txt3)">sous-graphe {1,2,4,5}</div></div>
<div style="flex:1;min-width:260px">
<p style="font-weight:700;margin:0 0 4px">Adjacence — sommets × sommets</p>
<table><tr><th></th><th>1</th><th>2</th><th>4</th><th>5</th></tr>
<tr><th>1</th><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>2</th><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><th>4</th><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><th>5</th><td>0</td><td>0</td><td>1</td><td>0</td></tr></table>
<p style="font-weight:700;margin:10px 0 4px">Incidence — sommets × arcs (<span style="color:var(--ko)">−1</span> part, <span style="color:var(--ok)">+1</span> arrive)</p>
<table><tr><th></th><th>(1,2)</th><th>(2,4)</th><th>(2,5)</th><th>(4,1)</th><th>(4,5)</th><th>(5,4)</th></tr>
<tr><th>1</th><td style="color:var(--ko)">−1</td><td>0</td><td>0</td><td style="color:var(--ok)">+1</td><td>0</td><td>0</td></tr>
<tr><th>2</th><td style="color:var(--ok)">+1</td><td style="color:var(--ko)">−1</td><td style="color:var(--ko)">−1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>4</th><td>0</td><td style="color:var(--ok)">+1</td><td>0</td><td style="color:var(--ko)">−1</td><td style="color:var(--ko)">−1</td><td style="color:var(--ok)">+1</td></tr>
<tr><th>5</th><td>0</td><td>0</td><td style="color:var(--ok)">+1</td><td>0</td><td style="color:var(--ok)">+1</td><td style="color:var(--ko)">−1</td></tr></table></div></div>`;})(),
retenir:`Adjacence = n×n (sommets × sommets) ; incidence = n×m (sommets × arcs). Orienté : −1 origine / +1 arrivée ; non orienté : +1 / +1. Auto-contrôle : chaque colonne d'incidence orientée somme à 0 ; le nombre de 1 de l'adjacence = nombre d'arcs.`},

{ch:1,id:"S05",title:"Arbre, forêt, ou ni l'un ni l'autre ? (tableau du TD 6)",
html:(function(){
const t1=(function(){const P={a:{x:75,y:35},b:{x:40,y:95},c:{x:110,y:95},d:{x:20,y:150},e:{x:62,y:150}};
let s=eg(P.a,P.b,{c:C.green,ra:13,rb:13})+eg(P.a,P.c,{c:C.green,ra:13,rb:13})+eg(P.b,P.d,{c:C.green,ra:13,rb:13})+eg(P.b,P.e,{c:C.green,ra:13,rb:13});
["a","b","c","d","e"].forEach(k=>s+=nd(P[k],"",{r:11,s:"green"}));return SVG("0 0 150 175",s);})();
const t2=(function(){const P={a:{x:60,y:35},b:{x:30,y:95},c:{x:90,y:95},d:{x:130,y:60},e:{x:130,y:130}};
let s=eg(P.a,P.b,{c:C.cyan,ra:13,rb:13})+eg(P.a,P.c,{c:C.cyan,ra:13,rb:13})+eg(P.d,P.e,{c:C.cyan,ra:13,rb:13});
["a","b","c","d","e"].forEach(k=>s+=nd(P[k],"",{r:11,s:"cyan"}));return SVG("0 0 160 175",s);})();
const t3=(function(){const P={a:{x:70,y:35},b:{x:35,y:95},c:{x:105,y:95},d:{x:130,y:150}};
let s=eg(P.a,P.b,{c:C.red,w:2,ra:13,rb:13})+eg(P.a,P.c,{c:C.red,w:2,ra:13,rb:13})+eg(P.b,P.c,{c:C.red,w:2,ra:13,rb:13})+eg(P.c,P.d,{c:C.red,ra:13,rb:13});
["a","b","c","d"].forEach(k=>s+=nd(P[k],"",{r:11,s:"red"}));return SVG("0 0 160 175",s);})();
return `<div class="sg-row" style="text-align:center">
<div class="sg-cell"><div class="sg-cap" style="color:${C.green}">(a) connexe + acyclique</div>${t1}<div class="sg-seq" style="color:${C.green}">ARBRE ✔ (5 sommets, 4 arêtes)</div></div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.cyan}">(b) acyclique, non connexe</div>${t2}<div class="sg-seq" style="color:${C.cyan}">FORÊT ✔, arbre ✘ (3 arêtes)</div></div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.red}">(c) contient un cycle</div>${t3}<div class="sg-seq" style="color:${C.red}">ni forêt ni arbre ✘✘</div></div></div>`;})(),
retenir:`Forêt = acyclique. Arbre = acyclique ET connexe. Pour un arbre : |A| = |S| − 1 (vérifiez (a) : 5 sommets, 4 arêtes). En (b), 3 arêtes = 5 − 2 composantes → déconnecté. Théorème clé : 2 propriétés parmi {connexe, acyclique, n−1 arêtes} ⟹ la 3ᵉ.`},

/* ============ CHAPITRE 2 — ARBRES ============ */
{ch:2,id:"S06",title:"Anatomie d'un arbre — l'exemple des révisions",
html:(function(){const P={E:{x:250,y:50},F:{x:140,y:120},A:{x:360,y:120},T:{x:80,y:195},S:{x:185,y:195},V:{x:300,y:195},U:{x:420,y:195},G:{x:55,y:270},I:{x:265,y:270},J:{x:335,y:270}};
let b="";[[35,50],[35,120],[35,195],[35,270]].forEach((g,i)=>{b+=`<line x1="20" y1="${g[1]}" x2="470" y2="${g[1]}" class="gl"/><text x="478" y="${g[1]+4}" class="tag" fill="${C.gray}" style="font-size:11px">${i}</text>`;});
const E=[["E","F"],["E","A"],["F","T"],["F","S"],["T","G"],["A","V"],["A","U"],["V","I"],["V","J"]];
b+=E.map(e=>eg(P[e[0]],P[e[1]],{c:C.line,w:1.8,ra:18,rb:18})).join("");
b+=nd(P.E,"E",{r:18,s:"orange",top:"RACINE"});
["F","A","T","V"].forEach(k=>b+=nd(P[k],k,{r:18}));
["S","U","G","I","J"].forEach(k=>b+=nd(P[k],k,{r:18,s:"green"}));
return SVG("0 0 500 295",b);})(),
legend:leg([{c:C.orange,t:"racine (sans père)"},{c:C.green,t:"feuilles (sans fils) : G, S, I, J, U"},{c:C.gray,t:"niveaux = profondeur"}]),
retenir:`Taille = 10 nœuds · hauteur = profondeur max = 3 (convention cours : racine à 0, on compte les ARÊTES). 5 feuilles. Père de T = F ; frère de U = V. ⚠ La fonction hauteur() du TP compterait les NŒUDS → 4 : citez toujours votre convention.`},

{ch:2,id:"S07",title:"Les 4 parcours sur l'arbre du cours 7 — ordres numérotés",
html:`<div class="sg-grid2">
${c7tree([1,2,7,3,4,8,9,5,6],C.green,"Préfixé (RGD)","A B D E H I C F G")}
${c7tree([6,2,8,1,4,7,9,3,5],C.cyan,"Infixé (GRD)","D B H E I A F C G")}
${c7tree([9,5,8,1,4,6,7,2,3],C.orange,"Postfixé (GDR)","D H I E B F G C A")}
${c7tree([1,2,3,4,5,6,7,8,9],C.violet,"Largeur (file)","A B C D E F G H I")}</div>`,
retenir:`Même arbre, 4 ordres (la pastille verte = rang de visite). Test instantané : la racine A est 1ʳᵉ en préfixé, dernière en postfixé. Préfixé et infixé sont les corrigés exacts du cours 7. La largeur utilise une FILE (jamais récursif). Refaites sur l'arbre du TD 7 : préfixé 1 2 4 8 9 5 10 3 6 7.`},

{ch:2,id:"S08",title:"Construire un ABR par insertions : 4, 2, 6, 1, 3, 7 puis 5 (TP)",
html:(function(){
function bst(P,E,extra){let s=E.map(e=>eg(P[e[0]],P[e[1]],{c:C.line,w:1.7,ra:15,rb:15})).join("");for(const k in P)s+=nd(P[k],P[k].l,{r:15,s:P[k].s});return (extra||"")+s;}
const A={a:{x:70,y:30,l:"4"},b:{x:35,y:90,l:"2"},c:{x:105,y:90,l:"6"}};
const B={a:{x:75,y:28,l:"4"},b:{x:40,y:85,l:"2"},c:{x:110,y:85,l:"6"},d:{x:20,y:142,l:"1"},e:{x:62,y:142,l:"3"},f:{x:132,y:142,l:"7"}};
const Cc={a:{x:75,y:28,l:"4"},b:{x:40,y:85,l:"2"},c:{x:110,y:85,l:"6"},d:{x:20,y:142,l:"1"},e:{x:62,y:142,l:"3"},f:{x:132,y:142,l:"7"},g:{x:90,y:142,l:"5",s:"green"}};
const arrow=eg({x:110,y:85},{x:90,y:142},{c:C.green,w:2.4,dir:1,ra:15,rb:15});
return `<div class="sg-row" style="text-align:center">
<div class="sg-cell"><div class="sg-cap">① insère 4, 2, 6</div>${SVG("0 0 150 130",bst(A,[["a","b"],["a","c"]]))}</div>
<div class="sg-cell"><div class="sg-cap">② insère 1, 3, 7</div>${SVG("0 0 160 180",bst(B,[["a","b"],["a","c"],["b","d"],["b","e"],["c","f"]]))}</div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.green}">③ insère 5 : 5&gt;4 ↘, 5&lt;6 ↙</div>${SVG("0 0 160 180",bst(Cc,[["a","b"],["a","c"],["b","d"],["b","e"],["c","f"]],arrow))}</div></div>`;})(),
retenir:`La racine d'un ABR construit par insertions = le PREMIER inséré (4), jamais le minimum. Chaque élément descend (plus petit ↙ / plus grand ↘) et devient une feuille : 5 finit fils gauche de 6 — c'est insertion_ABR(a,5) du TP. Un doublon (insertion_ABR(a,3)) serait ignoré silencieusement.`},

{ch:2,id:"S09",title:"Suppression dans un ABR — les 3 cas du cours",
html:(function(){
function bst(P,E,marks){let s=E.map(e=>eg(P[e[0]],P[e[1]],{c:C.line,w:1.7,ra:15,rb:15})).join("");for(const k in P)s+=nd(P[k],P[k].l,{r:15,s:P[k].s});if(marks)s+=marks;return s;}
const cross=p=>`<line x1="${p.x-9}" y1="${p.y-9}" x2="${p.x+9}" y2="${p.y+9}" stroke="${C.red}" stroke-width="2.6"/><line x1="${p.x+9}" y1="${p.y-9}" x2="${p.x-9}" y2="${p.y+9}" stroke="${C.red}" stroke-width="2.6"/>`;
const A={a:{x:75,y:28,l:"4"},b:{x:40,y:85,l:"2"},c:{x:110,y:85,l:"6"},d:{x:18,y:142,l:"1"},e:{x:62,y:142,l:"3"}};
const B={a:{x:70,y:28,l:"4"},b:{x:35,y:85,l:"2"},c:{x:105,y:85,l:"6"},f:{x:135,y:142,l:"7",s:"cyan"}};
const Cc={a:{x:75,y:28,l:"4"},b:{x:40,y:85,l:"2"},c:{x:110,y:85,l:"6",s:"orange"},g:{x:85,y:142,l:"5"},f:{x:135,y:142,l:"7",s:"orange"}};
return `<div class="sg-row" style="text-align:center">
<div class="sg-cell"><div class="sg-cap" style="color:${C.green}">① feuille : supprimer 1</div>${SVG("0 0 150 175",bst(A,[["a","b"],["a","c"],["b","d"],["b","e"]],cross(A.d)))}<div class="sg-seq">on l'enlève, c'est tout</div></div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.cyan}">② un fils : supprimer 6</div>${SVG("0 0 175 175",bst(B,[["a","b"],["a","c"],["c","f"]],cross(B.c)))}<div class="sg-seq">7 remonte à la place de 6</div></div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.orange}">③ deux fils : supprimer 6</div>${SVG("0 0 175 175",bst(Cc,[["a","b"],["a","c"],["c","g"],["c","f"]]))}<div class="sg-seq" style="color:${C.orange}">remplacer par 7 (successeur)</div></div></div>`;})(),
retenir:`① feuille → retirer. ② un fils → l'enfant remonte. ③ deux fils → remplacer par le SUCCESSEUR (min du sous-arbre droit ; min_value_node du TP descend tout à gauche) ou le prédécesseur (max du sous-arbre gauche). Test du TP : supprimer 6 → infixé 1 2 3 4 5 7 (toujours trié = preuve de non-erreur).`},

/* ============ CHAPITRE 3 — PLUS COURTS CHEMINS ============ */
{ch:3,id:"S10",title:"Dijkstra (exemple 1) — l'arborescence des plus courts chemins",
html:(function(){const P={A:{x:70,y:160},B:{x:230,y:65},C:{x:430,y:65},E:{x:230,y:255},D:{x:430,y:255}};
let b=eg(P.A,P.B,{dir:1,lbl:"10"});
b+=eg(P.A,P.E,{dir:1,c:C.green,w:3,lbl:"5",lc:C.green});
b+=eg(P.B,P.C,{dir:1,c:C.green,w:3,lbl:"1",lc:C.green});
b+=eg(P.B,P.E,{dir:1,curve:26,lbl:"2"})+eg(P.E,P.B,{dir:1,curve:26,c:C.green,w:3,lbl:"3",lc:C.green});
b+=eg(P.E,P.C,{dir:1,lbl:"9"});
b+=eg(P.E,P.D,{dir:1,c:C.green,w:3,lbl:"2",lc:C.green});
b+=eg(P.D,P.C,{dir:1,curve:26,lbl:"6"})+eg(P.C,P.D,{dir:1,curve:26,lbl:"4"});
b+=eg(P.D,P.A,{dir:1,curve:40,lbl:"7"});
b+=nd(P.A,"A",{s:"orange",bot:"0"})+nd(P.B,"B",{s:"green",top:"8"})+nd(P.C,"C",{s:"green",top:"9"})+nd(P.E,"E",{s:"green",bot:"5"})+nd(P.D,"D",{s:"green",bot:"7"});
return SVG("0 0 520 320",b);})(),
legend:leg([{c:C.green,t:"arcs retenus = arbre des PCC (sans cycle)"},{c:C.orange,t:"source A"}]),
retenir:`La table EST la méthode : à chaque ligne on fixe le minimum non fixé (ordre 0, 5, 7, 8, 9 — toujours croissant) et on relâche ses arcs. C change 3 fois (14→13→9_B) ; seule sa valeur à la fixation compte. L'exposant (9_B) donne le père → chemin A→E→B→C reconstruit en remontant.`,
table:`<table><tr><th>fixé</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
<tr><td>A</td><td><b>0</b></td><td>10<sub>A</sub></td><td>∞</td><td>∞</td><td style="color:var(--ok)"><b>5<sub>A</sub></b></td></tr>
<tr><td>E</td><td>•</td><td>8<sub>E</sub></td><td>14<sub>E</sub></td><td style="color:var(--ok)"><b>7<sub>E</sub></b></td><td>•</td></tr>
<tr><td>D</td><td>•</td><td style="color:var(--ok)"><b>8<sub>E</sub></b></td><td>13<sub>D</sub></td><td>•</td><td>•</td></tr>
<tr><td>B</td><td>•</td><td>•</td><td style="color:var(--ok)"><b>9<sub>B</sub></b></td><td>•</td><td>•</td></tr></table>`},

{ch:3,id:"S11",title:"Bellman-Ford — poids négatifs et table OPT(i, v)",
html:(function(){const P={s:{x:450,y:150},a:{x:95,y:60},b:{x:95,y:150},c:{x:95,y:245},d:{x:275,y:95},e:{x:275,y:210}};
let b=eg(P.s,P.a,{dir:1,curve:38,lbl:"−3",lc:C.red});
b+=eg(P.s,P.d,{dir:1,lbl:"4"});
b+=eg(P.s,P.e,{dir:1,lbl:"2"});
b+=eg(P.s,P.c,{dir:1,curve:-38,lbl:"3"});
b+=eg(P.a,P.d,{dir:1,lbl:"9"});
b+=eg(P.d,P.b,{dir:1,lbl:"−1",lc:C.red});
b+=eg(P.b,P.a,{dir:1,lbl:"−4",lc:C.red});
b+=eg(P.b,P.c,{dir:1,lbl:"8"});
b+=eg(P.e,P.b,{dir:1,lbl:"−2",lc:C.red});
b+=eg(P.c,P.e,{dir:1,lbl:"−3",lc:C.red});
b+=nd(P.s,"s",{s:"orange"})+nd(P.a,"a")+nd(P.b,"b")+nd(P.c,"c")+nd(P.d,"d")+nd(P.e,"e");
return SVG("0 0 520 300",b);})(),
retenir:`Colonne i = « meilleur chemin avec AU PLUS i arcs ». Les valeurs DESCENDENT au fil des colonnes (a : −3→−4→−6) : Dijkstra en serait incapable. d ne change qu'à la DERNIÈRE colonne (i=5=n−1) → preuve qu'il faut aller jusqu'à n−1. Une passe de plus sans changement ⟹ aucun cycle négatif.`,
table:`<table><tr><th>i =</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><th>s</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>a</th><td>∞</td><td>−3</td><td>−3</td><td style="background:var(--warnSoft)">−4</td><td style="background:var(--warnSoft)">−6</td><td>−6</td></tr>
<tr><th>b</th><td>∞</td><td>∞</td><td style="background:var(--warnSoft)">0</td><td style="background:var(--warnSoft)">−2</td><td>−2</td><td>−2</td></tr>
<tr><th>c</th><td>∞</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><th>d</th><td>∞</td><td>4</td><td>4</td><td>4</td><td>4</td><td style="background:var(--warnSoft)"><b>3</b></td></tr>
<tr><th>e</th><td>∞</td><td>2</td><td style="background:var(--warnSoft)">0</td><td>0</td><td>0</td><td>0</td></tr></table>`},

{ch:3,id:"S12",title:"Quel algorithme pour quel graphe ? (arbre de décision)",
html:(function(){
function box(x,y,w,h,t,sub,col){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col?F[({"#10b981":"green","#38bdf8":"cyan","#f43f5e":"red","#a78bfa":"violet","#f59e0b":"orange"})[col]]:F.base}" stroke="${col||C.blue}" stroke-width="2"/><text x="${x+w/2}" y="${y+(sub?h/2-2:h/2+5)}" text-anchor="middle" class="nl" style="font-size:13px" fill="${col||C.blue}">${t}</text>${sub?`<text x="${x+w/2}" y="${y+h/2+15}" text-anchor="middle" class="tag" fill="var(--txt2)" style="font-size:11px">${sub}</text>`:""}`;}
function lab(x,y,t){return `<text x="${x}" y="${y}" text-anchor="middle" class="tag" fill="${C.gray}" style="font-size:11px">${t}</text>`;}
let b=box(170,12,180,38,"Plus courts chemins ?");
b+=eg({x:200,y:50},{x:90,y:92},{dir:1})+eg({x:260,y:50},{x:260,y:92},{dir:1})+eg({x:320,y:50},{x:430,y:92},{dir:1});
b+=lab(120,72,"poids ≥ 0")+lab(305,72,"poids quelconques")+lab(420,78,"cycle négatif");
b+=box(20,94,150,52,"DIJKSTRA","source unique · glouton",C.green);
b+=box(185,94,150,52,"BELLMAN-FORD","source unique · O(m×n)",C.cyan);
b+=box(360,94,140,52,"PAS de PCC","on boucle à l'infini",C.red);
b+=eg({x:95,y:146},{x:95,y:186},{dir:1})+lab(95,170,"DAG ?")+box(20,188,150,40,"tri topologique","une passe, linéaire",C.orange);
b+=eg({x:260,y:146},{x:260,y:186},{dir:1})+lab(260,170,"tous les couples ?")+box(185,188,150,40,"FLOYD-WARSHALL","",C.violet);
return SVG("0 0 520 240",b);})(),
retenir:`Le réflexe : ① poids ≥ 0 → Dijkstra ; ② poids quelconques, 1 source → Bellman-Ford O(m×n) ; ③ tous les couples → Floyd-Warshall ; ④ DAG → tri topologique (linéaire, le 3ᵉ graphe du TD) ; ⑤ cycle négatif accessible → les PCC n'existent pas. Détection du cycle : Bellman-Ford si la ligne n change encore.`},

/* ============ CHAPITRE 4 — GLOUTONS ============ */
{ch:4,id:"S13",title:"Kruskal pas à pas — arêtes acceptées ①–⑥, rejetées ✗",
html:(function(){const P={a:{x:70,y:75},b:{x:240,y:115},c:{x:430,y:70},d:{x:60,y:230},e:{x:315,y:185},f:{x:235,y:285},g:{x:445,y:270}};
const E=[["a","b",7,1,1],["b","c",8,0,0],["a","d",5,1,1],["b","d",9,0,0],["d","e",15,0,0],["b","e",7,1,1],["c","e",5,1,1],["d","f",6,1,1],["e","f",8,0,0],["e","g",9,1,1],["f","g",11,0,0]];
let b=E.map(e=>eg(P[e[0]],P[e[1]],e[3]?{c:C.green,w:3,lbl:e[2],lc:C.green}:{c:C.red,dash:1,w:1.6,lbl:e[2]+" ✗",lc:C.red})).join("");
for(const k in P)b+=nd(P[k],k,{r:18});
const ord={"a-d":1,"c-e":2,"d-f":3,"a-b":4,"b-e":5,"e-g":6};
const mid=(u,v)=>({x:(P[u].x+P[v].x)/2,y:(P[u].y+P[v].y)/2});
Object.entries(ord).forEach(([k,n])=>{const[u,v]=k.split("-");const m=mid(u,v);b+=badge({x:m.x,y:m.y-16},n,C.green,10);});
return SVG("0 0 520 320",b);})(),
legend:leg([{c:C.green,t:"acceptée (pas de cycle) — ①→⑥"},{c:C.red,t:"rejetée (créerait un cycle)"}]),
retenir:`Kruskal trie toutes les arêtes puis teste « cycle ? » : a–d(5)①, c–e(5)②, d–f(6)③, a–b(7)④, b–e(7)⑤ ; b–c(8) ✗, e–f(8) ✗, b–d(9) ✗ ; e–g(9)⑥ → MST poids 39. Kruskal travaille en morceaux séparés (① et ② ne se touchent pas). Arrêt à 6 arêtes = n−1.`},

{ch:4,id:"S14",title:"Prim depuis a — l'arbre grandit d'un seul tenant",
html:(function(){const P={a:{x:70,y:75},b:{x:240,y:115},c:{x:430,y:70},d:{x:60,y:230},e:{x:315,y:185},f:{x:235,y:285},g:{x:445,y:270}};
const E=[["a","b",7,1],["b","c",8,0],["a","d",5,1],["b","d",9,0],["d","e",15,0],["b","e",7,1],["c","e",5,1],["d","f",6,1],["e","f",8,0],["e","g",9,1],["f","g",11,0]];
let b=E.map(e=>eg(P[e[0]],P[e[1]],e[3]?{c:C.green,w:3,lbl:e[2],lc:C.green}:{c:C.line,w:1.6,lbl:e[2]})).join("");
b+=nd(P.a,"a",{r:18,s:"orange"});["b","c","d","e","f","g"].forEach(k=>b+=nd(P[k],k,{r:18}));
const ord={"a-d":1,"d-f":2,"a-b":3,"b-e":4,"c-e":5,"e-g":6};
const mid=(u,v)=>({x:(P[u].x+P[v].x)/2,y:(P[u].y+P[v].y)/2});
Object.entries(ord).forEach(([k,n])=>{const[u,v]=k.split("-");const m=mid(u,v);b+=badge({x:m.x,y:m.y-16},n,C.cyan,10);});
return SVG("0 0 520 320",b);})(),
legend:leg([{c:C.orange,t:"sommet de départ a"},{c:C.cyan,t:"ordre d'ajout (arêtes sortantes)"}]),
retenir:`Prim n'ajoute que des arêtes SORTANTES de l'arbre : a–d(5)①, d–f(6)②, a–b(7)③, b–e(7)④, c–e(5)⑤, e–g(9)⑥. c–e(5) — la moins chère du graphe — doit attendre ⑤ (avant, ni c ni e n'étaient dans l'arbre). Même MST que Kruskal (39), ordre différent : la question de comparaison type.`},

{ch:4,id:"S15",title:"Sélection d'activités (TD 9) — frise du glouton",
html:(function(){const acts=[["A",1,4,1],["B",3,5,0],["C",0,6,0],["D",5,7,1],["E",3,9,0],["F",5,9,0],["G",6,10,0],["H",8,11,1],["I",8,12,0],["J",2,14,0],["K",12,16,1]];
const X=t=>48+t*27, Y=i=>30+i*20.5;
let b="";
for(let t=0;t<=16;t+=2)b+=`<line x1="${X(t)}" y1="22" x2="${X(t)}" y2="260" class="gl"/><text x="${X(t)}" y="278" text-anchor="middle" class="tag" fill="${C.gray}" style="font-size:10px">${t}</text>`;
[4,7,11].forEach(t=>b+=`<line x1="${X(t)}" y1="22" x2="${X(t)}" y2="260" stroke="${C.green}" stroke-width="1.3" stroke-dasharray="5,3"/>`);
acts.forEach((a,i)=>{const sel=a[3];const col=sel?C.green:C.gray;
  b+=`<text x="28" y="${Y(i)+12}" text-anchor="middle" class="nl" style="font-size:12px" fill="${col}">${a[0]}</text>`;
  b+=`<rect x="${X(a[1])}" y="${Y(i)}" width="${X(a[2])-X(a[1])}" height="15" rx="5" fill="${sel?F.green:F.dim}" stroke="${col}" stroke-width="${sel?2:1.2}"/>`;
  b+=`<text x="${X(a[1])+6}" y="${Y(i)+11.5}" class="tag" style="font-size:9.5px" fill="${col}">[${a[1]},${a[2]}]</text>`;});
return SVG("0 0 500 290",b);})(),
legend:leg([{c:C.green,t:"sélectionnées : A, D, H, K (4)"},{c:C.gray,t:"rejetées (chevauchent)"}]),
retenir:`On prend l'activité qui FINIT le plus tôt (A, fin 4), on raye tout ce qui commence avant 4, on recommence : D (fin 7) → H (fin 11) → K. Résultat du TD : {A, D, H, K}. Voyez C [0,6] et J [2,14] : commencer tôt ≠ bon choix → le tri par début échoue.`},

{ch:4,id:"S16",title:"TSP (TD 9) : plus proche voisin (16) battu par un meilleur tour (13)",
html:(function(){const pos={A:{x:130,y:45},B:{x:235,y:120},C:{x:195,y:230},D:{x:65,y:230},E:{x:25,y:120}};
function tour(seq,w,col){let s="";for(let i=0;i<seq.length-1;i++){const a=pos[seq[i]],b=pos[seq[i+1]];s+=eg(a,b,{c:col,w:2.6,lbl:w[i],lc:col,ra:18,rb:18});}for(const k in pos)s+=nd(pos[k],k,{r:18,s:k==="A"?"orange":"base"});return s;}
return `<div class="sg-row" style="text-align:center">
<div class="sg-cell"><div class="sg-cap" style="color:${C.red}">Glouton : A→C→D→B→E→A</div>${SVG("0 0 270 270",tour(["A","C","D","B","E","A"],[2,4,1,6,3],C.red))}<div class="sg-seq" style="color:${C.red}">total = 16</div></div>
<div class="sg-cell"><div class="sg-cap" style="color:${C.green}">Meilleur : A→C→B→D→E→A</div>${SVG("0 0 270 270",tour(["A","C","B","D","E","A"],[2,5,1,2,3],C.green))}<div class="sg-seq" style="color:${C.green}">total = 13 ✔</div></div></div>`;})(),
retenir:`Plus proche voisin depuis A : A→C(2)→D(4)→B(1)→E(6)→A(3) = 16. Mais A→C→B→D→E→A = 13. Le piège : depuis C, choisir D(4) au lieu de B(5) « économise 1 »… puis force le coûteux B–E(6). Et n'oubliez JAMAIS l'arc de retour vers A dans le total.`},

{ch:4,id:"S17",title:"Sac à dos glouton (cours, 10 kg) : 3 stratégies, 3 échecs",
html:(function(){
function col(x,title,parts,val,c){let s=`<text x="${x+48}" y="20" text-anchor="middle" class="sg-cap2" fill="${c}">${title}</text>`;let y=32;parts.forEach(p=>{const h=p[0]*9.5;s+=`<rect x="${x+12}" y="${y}" width="72" height="${h}" rx="5" fill="${c===C.red?F.red:c===C.green?F.green:F.dim}" stroke="${c}" stroke-width="1.5"/><text x="${x+48}" y="${y+h/2+4}" text-anchor="middle" class="tag" style="font-size:10px">${p[1]}</text>`;y+=h+3;});s+=`<text x="${x+48}" y="168" text-anchor="middle" class="nl" style="font-size:13px" fill="${c}">${val}</text>`;return s;}
let b=col(0,"① poids ↑",[[2,"2·1"],[2,"2·1"],[2,"2·1"],[3,"3·7"]],"10",C.gray);
b+=col(120,"② valeur ↓",[[8,"8·13"],[2,"2·1"]],"14",C.gray);
b+=col(240,"③ ratio ↓",[[3,"3·7"],[5,"5·10"],[2,"2·1"]],"18",C.red);
b+=col(370,"OPTIMUM",[[5,"5·10"],[5,"5·10"]],"20 ✔",C.green);
return SVG("0 0 470 185",b);})(),
legend:leg([{c:C.red,t:"meilleur glouton (ratio) = 18"},{c:C.green,t:"optimum réel = 20"}]),
retenir:`Capacité 10 kg. Poids ↑ → 10 ; valeur ↓ → 14 ; ratio ↓ → 18… optimum = 20 (les deux objets 5 kg). L'objet 3 kg (ratio 2.3, « localement génial ») vole la place des deux 5 kg. Le cours conclut : sac à dos glouton = non optimal. Seule la DP trouve 20.`},

/* ============ CHAPITRE 5 — PROGRAMMATION DYNAMIQUE ============ */
{ch:5,id:"S18",title:"Fibonacci naïf — l'arbre d'appels de fibo(5) explose",
html:(function(){const P={
n0:{x:260,y:35,l:"F5",s:"base"},
n1:{x:140,y:95,l:"F4",s:"base"},n2:{x:385,y:95,l:"F3",s:"orange"},
n3:{x:75,y:155,l:"F3",s:"orange"},n4:{x:200,y:155,l:"F2",s:"cyan"},n5:{x:325,y:155,l:"F2",s:"cyan"},n6:{x:445,y:155,l:"F1",s:"dim"},
n7:{x:40,y:215,l:"F2",s:"cyan"},n8:{x:115,y:215,l:"F1",s:"dim"},n9:{x:170,y:215,l:"F1",s:"dim"},n10:{x:230,y:215,l:"F0",s:"dim"},n11:{x:295,y:215,l:"F1",s:"dim"},n12:{x:355,y:215,l:"F0",s:"dim"},
n13:{x:18,y:272,l:"F1",s:"dim"},n14:{x:62,y:272,l:"F0",s:"dim"}};
const E=[["n0","n1"],["n0","n2"],["n1","n3"],["n1","n4"],["n2","n5"],["n2","n6"],["n3","n7"],["n3","n8"],["n4","n9"],["n4","n10"],["n5","n11"],["n5","n12"],["n7","n13"],["n7","n14"]];
let b=E.map(e=>eg(P[e[0]],P[e[1]],{c:C.line,w:1.5,ra:16,rb:16})).join("");
for(const k in P)b+=nd(P[k],P[k].l,{r:16,s:P[k].s});
return SVG("0 0 480 300",b);})(),
legend:leg([{c:C.orange,t:"F3 recalculé 2×"},{c:C.cyan,t:"F2 recalculé 3×"},{c:C.gray,t:"F1, F0 répétés"}]),
retenir:`Dessiner cet arbre = LA réponse à « pourquoi le récursif naïf est inefficace ? » : montrez un sous-arbre dupliqué (F3 ×2, F2 ×3). La DP/mémoïsation calcule chaque valeur UNE fois → linéaire. Pour Fibonacci, 2 variables suffisent (f0, f1 = f1, f0+f1).`},

{ch:5,id:"S19",title:"Sac à dos DP (TP 10) — table v[c][k] et remontée de la solution",
html:`<p style="font-size:.85rem;color:var(--txt3);margin:0 0 8px">Capacité 10 — A(2,6) · B(3,8) · C(4,7) · D(5,12). Récurrence : v[c][k] = max( v[c][k−1] , v[c−p_k][k−1] + v_k ).</p>`,
table:`<table>
<tr><th>c \\ k</th><th>∅</th><th>+A</th><th>+B</th><th>+C</th><th>+D</th></tr>
<tr><th>0</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>2</th><td>0</td><td style="background:var(--warnSoft)"><b>6</b></td><td>6</td><td>6</td><td>6</td></tr>
<tr><th>3</th><td>0</td><td>6</td><td>8</td><td>8</td><td>8</td></tr>
<tr><th>5</th><td>0</td><td>6</td><td style="background:var(--warnSoft)"><b>14</b></td><td>14</td><td>14</td></tr>
<tr><th>7</th><td>0</td><td>6</td><td>14</td><td>15</td><td>18</td></tr>
<tr><th>8</th><td>0</td><td>6</td><td>14</td><td>15</td><td>20</td></tr>
<tr><th>9</th><td>0</td><td>6</td><td>14</td><td>21</td><td>21</td></tr>
<tr><th>10</th><td>0</td><td>6</td><td>14</td><td>21</td><td style="background:var(--okSoft);color:var(--ok)"><b>26 ★</b></td></tr></table>
<p style="font-size:.87rem;margin-top:8px"><b>Remontée</b> : 26 vient de v[5][C]+12 → <b style="color:var(--ok)">D pris</b> · v[5][C]=v[5][B] → C non pris · 14 = v[2][A]+8 → <b style="color:var(--ok)">B pris</b> · 6 = 0+6 → <b style="color:var(--ok)">A pris</b>. Solution : <b>{A, B, D} = 10 kg, valeur 26</b>.</p>`,
retenir:`Chaque case = un sous-problème résolu une fois → complexité O(nC). Pour retrouver LES OBJETS : partir de la case finale, comparer à la case de gauche (identique = non pris ; différente = pris, on saute de p_k lignes). Le glouton par ratio n'aurait pas garanti 26 ; la DP, si.`},

{ch:5,id:"S20",title:"LIS (cours) T = [8,1,3,7,5,6,4] — flèches de prédécesseurs",
html:(function(){const T=[8,1,3,7,5,6,4],L=[1,1,2,3,3,4,3];const X=i=>40+i*62;
let b="";
const arc=(i,j,col,w)=>{const x1=X(i)+24,x2=X(j)+24,h=40+Math.abs(j-i)*10;return `<path d="M${x1},58 C${x1},${58-h} ${x2},${58-h} ${x2},58" fill="none" stroke="${col}" stroke-width="${w}" marker-end="url(#${col===C.green?'mkg':'mk'})"/>`;};
b+=arc(2,3,C.gray,1.4)+arc(2,6,C.gray,1.4);
[[1,2],[2,4],[4,5]].forEach(p=>b+=arc(p[0],p[1],C.green,2.6));
T.forEach((v,i)=>{const inC=[1,2,4,5].includes(i);
  b+=`<rect x="${X(i)}" y="62" width="48" height="38" rx="9" fill="${inC?F.green:F.base}" stroke="${inC?C.green:C.blue}" stroke-width="2"/><text x="${X(i)+24}" y="86" text-anchor="middle" class="nl" style="font-size:15px">${v}</text><text x="${X(i)+24}" y="120" text-anchor="middle" class="wl" fill="${L[i]===4?C.green:C.gray}">L=${L[i]}</text>`;});
return SVG("0 0 480 140",b);})(),
legend:leg([{c:C.green,t:"chaîne optimale 1→3→5→6 (longueur 4)"},{c:C.gray,t:"autres prédécesseurs possibles"}]),
retenir:`Pour chaque case : regarder TOUS les éléments d'avant qui sont ≤, prendre le meilleur L, +1. Table L = [1,1,2,3,3,4,3] → réponse max(L) = 4. ⚠ Le tableau finit par 4 (L=3) exprès : répondre « L du dernier » = piège du cours. TP 10 : [3,1,8,2,5] → L=[1,1,2,2,3] → 3.`},

{ch:5,id:"S21",title:"Monnaie {1,3,4} : glouton (3 pièces) vs DP (2 pièces) pour 6",
html:(function(){
function coin(x,y,r,t,c){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c===C.red?F.red:F.green}" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" class="nl">${t}</text>`;}
let b=`<text x="120" y="22" text-anchor="middle" class="sg-cap2" fill="${C.red}">GLOUTON : 3 pièces ✗</text>`;
b+=coin(90,62,26,"4",C.red)+coin(70,118,19,"1",C.red)+coin(118,118,19,"1",C.red);
b+=`<text x="360" y="22" text-anchor="middle" class="sg-cap2" fill="${C.green}">DP : 2 pièces ✔</text>`;
b+=coin(320,75,28,"3",C.green)+coin(400,75,28,"3",C.green);
b+=`<line x1="240" y1="32" x2="240" y2="150" class="gl"/>`;
b+=`<text x="120" y="160" text-anchor="middle" class="tag" fill="${C.gray}" style="font-size:11px">plus grande pièce ≤ 6 → 4, puis 1+1</text>`;
b+=`<text x="360" y="125" text-anchor="middle" class="tag" fill="${C.gray}" style="font-size:11px">dp[6]=1+min(dp[5],dp[3],dp[2])</text>`;
b+=`<text x="360" y="142" text-anchor="middle" class="tag" fill="${C.gray}" style="font-size:11px">=1+min(2,1,2)=2</text>`;
return SVG("0 0 480 175",b);})(),
retenir:`Le glouton fait UN choix (la plus grande pièce) ; la DP compare les TROIS fins (terminer par 1, 3 ou 4 → dp[i−1], dp[i−3], dp[i−4]) et garde le min. D'où son optimalité. Table dp(0→8) : 0 1 2 1 1 2 2 2 2. Les indices viennent des pièces réelles {1,3,4}, jamais d'un schéma appris.`},
];
})();
