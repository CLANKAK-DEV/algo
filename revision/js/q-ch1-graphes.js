/* ============================================================
   Chapitre 1 — Théorie des graphes (Cours 6, TD 6)
   ============================================================ */
(function(){
const M = '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8b96b8"/></marker></defs>';
const NODE = (x,y,t)=>`<circle cx="${x}" cy="${y}" r="17" fill="rgba(108,123,255,.16)" stroke="#7c8cff" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">${t}</text>`;
const EDGE = (x1,y1,x2,y2,dir)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b96b8" stroke-width="1.6" ${dir?'marker-end="url(#ar)"':''}/>`;

/* Graphe orienté canonique du cours 6 : arcs {(1,2),(2,2),(2,4),(2,5),(4,1),(4,5),(5,4),(6,3)} */
const GD = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">${M}
${EDGE(78,60,165,60,1)}
<path d="M 212 45 C 230 20, 250 40, 228 53" fill="none" stroke="#8b96b8" stroke-width="1.6" marker-end="url(#ar)"/>
${EDGE(186,74,86,166,1)}${EDGE(195,78,195,161,1)}
${EDGE(66,163,66,80,1)}
${EDGE(85,180,166,180,1)}
<path d="M 180 193 C 140 215, 105 215, 80 195" fill="none" stroke="#8b96b8" stroke-width="1.6" marker-end="url(#ar)"/>
${EDGE(340,163,340,80,1)}
${NODE(60,60,"1")}${NODE(195,60,"2")}${NODE(340,60,"3")}${NODE(60,180,"4")}${NODE(195,180,"5")}${NODE(340,180,"6")}
<text x="248" y="22" font-size="11" fill="#8b96b8">boucle (2,2)</text></svg>
<p style="font-size:.85rem;color:var(--txt3)">Arcs : (1,2), (2,2), (2,4), (2,5), (4,1), (4,5), (5,4), (6,3) — le graphe orienté du cours 6.</p>`;

/* Graphe non orienté du cours 6 / TD : arêtes {1-2, 1-5, 2-5, 3-6}, sommet 4 isolé */
const GU = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">${M}
${EDGE(78,60,178,60,0)}${EDGE(70,76,185,166,0)}${EDGE(195,78,195,161,0)}${EDGE(340,78,340,161,0)}
${NODE(60,60,"1")}${NODE(195,60,"2")}${NODE(340,60,"3")}${NODE(60,180,"4")}${NODE(195,180,"5")}${NODE(340,180,"6")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">Graphe non orienté — arêtes : {1,2}, {1,5}, {2,5}, {3,6}.</p>`;

const Q = [

{id:"G01", topic:"Définitions de base", type:"qcm", diff:1,
q:`Un graphe orienté est représenté par un couple G = (S, A). Que désigne <b>A</b> ?`,
opts:[`Une relation binaire sur S : l'ensemble des <b>arcs</b>`,`L'ensemble des sommets accessibles depuis la racine`,`La matrice d'adjacence du graphe`,`L'ensemble des composantes connexes`],
ans:0,
exp:`<div class="why">Définition du cours 6 : « G est représenté par un couple (S, A) où S est un ensemble fini et A une <b>relation binaire sur S</b> ». S = sommets, A = arcs.</div>
<ul><li>La matrice d'adjacence n'est qu'une <i>représentation possible</i> de A, pas A lui-même.</li><li>Les composantes connexes se <i>déduisent</i> du graphe.</li></ul>
<div class="trap-note">Erreur fréquente : confondre l'objet mathématique (S, A) avec ses représentations en mémoire (listes, matrices).</div>`},

{id:"G02", topic:"Définitions de base", type:"vf", diff:1,
q:`<b>Vrai ou Faux</b> — Dans un graphe <b>non orienté</b>, les boucles (arête d'un sommet vers lui-même) sont interdites.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Le cours précise : « chaque arête est constituée de deux sommets <b>distincts</b>. Les boucles sont <b>interdites</b> ».</div>
<ul><li>En revanche, dans un graphe <b>orienté</b>, une boucle (u,u) est autorisée — exemple du cours : l'arc (2,2).</li></ul>
<div class="trap-note">Piège classique : le prof glisse une « arête {3,3} » dans un énoncé non orienté → c'est invalide.</div>`},

{id:"G03", topic:"Degrés & chemins", type:"qcm", diff:2,
q:`Dans un graphe orienté, une <b>boucle</b> est un circuit de longueur…`,
opts:["1","0","2","Une boucle n'est pas un circuit"],
ans:0,
exp:`<div class="why">Le cours définit : « Une boucle est un <b>circuit de longueur 1</b> » — un chemin (u, u) avec exactement un arc, qui revient à son point de départ.</div>
<ul><li>Longueur 0 = chemin sans arc : ce n'est pas un circuit (il faut « au moins un arc »).</li><li>Longueur 2 correspondrait à u→v→u avec deux arcs.</li></ul>`},

{id:"G04", topic:"Degrés & chemins", type:"fill", diff:2,
q:`${GD}<br>Quel est le <b>degré total</b> du sommet <b>2</b> (degré sortant + degré entrant) ?`,
accept:["5"], placeholder:"un nombre",
ans:"5",
exp:`<div class="why">Degré sortant de 2 : arcs (2,2), (2,4), (2,5) → <b>3</b>. Degré entrant : (1,2), (2,2) → <b>2</b>. Total = 3 + 2 = <b>5</b>.</div>
<ul><li>La <b>boucle (2,2)</b> compte une fois en sortant <i>et</i> une fois en entrant — c'est ce qui fait passer de 3 à 5.</li></ul>
<div class="trap-note">Erreur n°1 : oublier la boucle ou ne la compter qu'une fois → réponse fausse 3 ou 4.</div>`},

{id:"G05", topic:"Degrés & chemins", type:"qcm", diff:1,
q:`Un sommet est dit <b>isolé</b> lorsque…`,
opts:[`Son degré vaut 0 (aucune arête incidente)`,`Il n'a pas de successeur (mais peut avoir des prédécesseurs)`,`Il appartient à une composante connexe de taille 2`,`Il est une feuille de l'arbre`],
ans:0,
exp:`<div class="why">Cours 6 : « Si un sommet est de degré 0 […] il est dit <b>isolé</b> ».</div>
<ul><li>Un sommet sans successeur mais avec des prédécesseurs a un degré ≥ 1 : il n'est pas isolé (ex. le sommet 3 du graphe orienté du cours, qui reçoit l'arc (6,3)).</li><li>« Feuille » est du vocabulaire d'<i>arbre</i>, pas de graphe général.</li></ul>`},

{id:"G06", topic:"Connexité & composantes", type:"qcm", diff:1,
q:`${GU}<br>Quel sommet de ce graphe est <b>isolé</b> ?`,
opts:["4","3","6","Aucun"],
ans:0,
exp:`<div class="why">Le sommet <b>4</b> n'est touché par aucune arête → degré 0 → isolé. C'est l'exemple du cours 6.</div>
<ul><li>3 et 6 sont reliés entre eux par l'arête {3,6} : degré 1 chacun, pas isolés.</li></ul>
<div class="trap-note">À l'examen, vérifiez chaque sommet un par un : un sommet dessiné « au milieu » de lignes qui se croisent n'est pas forcément relié !</div>`},

{id:"G07", topic:"Connexité & composantes", type:"qcm", diff:2,
q:`${GU}<br>Quelles sont les <b>composantes connexes</b> de ce graphe ?`,
opts:[`{1,2,5}, {3,6} et {4}`,`{1,2,5,4} et {3,6}`,`{1,2,3,4,5,6} (une seule)`,`{1,2}, {5}, {3,6}, {4}`],
ans:0,
exp:`<div class="why">Réponse du cours : « Trois composantes connexes : <b>{1;2;5}, {3;6} et {4}</b> ». 1–2–5 forment un triangle, 3–6 sont reliés, 4 est seul.</div>
<ul><li>Une composante connexe = classe d'équivalence de la relation « est accessible à partir de » : un sommet isolé forme sa propre composante.</li><li>{1,2} et {5} séparés est impossible : l'arête {2,5} les relie.</li></ul>`},

{id:"G08", topic:"Connexité & composantes", type:"vf", diff:1,
q:`${GU}<br><b>Vrai ou Faux</b> — Ce graphe est connexe.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Connexe = chaque paire de sommets reliée par une chaîne. Ici impossible d'aller de 1 à 3, ou de joindre 4 : il y a 3 composantes connexes.</div>
<div class="trap-note">Un seul sommet isolé suffit à rendre tout le graphe non connexe.</div>`},

{id:"G09", topic:"Degrés & chemins", type:"qcm", diff:1,
q:`Un chemin est dit <b>élémentaire</b> si…`,
opts:[`Tous ses sommets sont distincts`,`Tous ses arcs ont un poids de 1`,`Il a une longueur ≤ n − 1`,`Il relie deux feuilles`],
ans:0,
exp:`<div class="why">Définition du cours : « Un chemin est élémentaire si ses sommets sont tous <b>distincts</b> » (aucun sommet visité deux fois).</div>
<ul><li>La conséquence « au plus n−1 arcs » (utile pour Bellman-Ford) découle de la définition, mais n'est pas la définition elle-même.</li></ul>`},

{id:"G10", topic:"Degrés & chemins", type:"qcm", diff:2,
q:`${GD}<br>Le chemin <b>(1, 2, 5, 4)</b> dans ce graphe est :`,
opts:[`Un chemin élémentaire de longueur 3`,`Un chemin élémentaire de longueur 4`,`Un chemin non élémentaire`,`Impossible : l'arc (5,4) n'existe pas`],
ans:0,
exp:`<div class="why">Les arcs (1,2), (2,5), (5,4) existent tous → c'est un chemin. La <b>longueur = nombre d'arcs = 3</b> (et non 4 !). Les sommets 1, 2, 5, 4 sont tous distincts → élémentaire. C'est l'exemple du cours.</div>
<div class="trap-note">Piège récurrent : la longueur d'un chemin compte les <b>arcs</b>, pas les sommets. Un chemin de 4 sommets a une longueur 3.</div>`},

{id:"G11", topic:"Degrés & chemins", type:"vf", diff:2,
q:`${GD}<br><b>Vrai ou Faux</b> — Le chemin <b>(2, 5, 4, 5)</b> est élémentaire.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Le sommet <b>5 apparaît deux fois</b> → non élémentaire. C'est exactement le contre-exemple du cours 6 : « le chemin (2;5;4;5) n'est pas élémentaire ».</div>
<ul><li>C'est bien un <i>chemin</i> valide (les arcs (2,5), (5,4), (4,5) existent), mais pas un chemin <i>élémentaire</i>.</li></ul>`},

{id:"G12", topic:"Degrés & chemins", type:"qcm", diff:2,
q:`Dans un graphe <b>non orienté</b>, une chaîne (u₀, u₁, …, u_k) forme un <b>cycle</b> si :`,
opts:[`u₀ = u_k et k ≥ 3`,`u₀ = u_k et k ≥ 1`,`u₀ = u_k et k ≥ 2`,`Elle contient deux fois la même arête`],
ans:0,
exp:`<div class="why">Définition du cours : cycle ⇔ <b>k ≥ 3</b> et u₀ = u_k. La condition k ≥ 3 évite de compter un aller-retour sur une même arête (u–v–u) comme un cycle.</div>
<ul><li>En <b>orienté</b>, la notion correspondante est le <b>circuit</b> : u₀ = u_k avec au moins un arc (une boucle suffit, k ≥ 1).</li></ul>
<div class="trap-note">Bien distinguer cycle (non orienté, k≥3) et circuit (orienté, k≥1) : question de cours typique.</div>`},

{id:"G13", topic:"Connexité & composantes", type:"qcm", diff:2,
q:`${GD}<br>Quelles sont les <b>composantes fortement connexes</b> (CFC) de ce graphe orienté ?`,
opts:[`{1,2,4,5}, {3} et {6}`,`{1,2,4,5} et {3,6}`,`{1,2,4,5,3,6} (une seule)`,`{1,2}, {4,5}, {3}, {6}`],
ans:0,
exp:`<div class="why">Réponse du cours : « Trois composantes fortement connexes : <b>{1;2;4;5}, {3} et {6}</b> ». Dans {1,2,4,5} : 1→2→4→1 est un circuit et 4→5→4 aussi → tous mutuellement accessibles.</div>
<ul><li>{3,6} n'est PAS une CFC : il y a 6→3 mais <b>aucun chemin de 3 vers 6</b> → l'accessibilité doit être <i>mutuelle</i>.</li><li>{1,2} et {4,5} séparés : faux car 2→4 et 4→1 unifient le tout.</li></ul>
<div class="trap-note">Pour une CFC il faut un chemin <b>dans les deux sens</b> entre chaque paire. Un seul sens ne suffit jamais.</div>`},

{id:"G14", topic:"Représentations matricielles", type:"qcm", diff:1,
q:`Pour un graphe à <b>n sommets</b> et <b>m arcs</b>, la matrice d'<b>adjacence</b> a pour dimensions :`,
opts:["n × n","n × m","m × m","m × n"],
ans:0,
exp:`<div class="why">La matrice d'adjacence croise <b>sommets × sommets</b> : M[i][j] = 1 s'il existe un arc de i vers j → dimensions <b>n × n</b>.</div>
<ul><li>n × m correspond à la matrice d'<b>incidence</b> (sommets × arcs).</li></ul>
<div class="trap-note">« Adjacence = n×n, incidence = n×m » : à réciter avant l'examen, la confusion est LE piège des questions de représentation.</div>`},

{id:"G15", topic:"Représentations matricielles", type:"qcm", diff:2,
q:`Dans la matrice d'<b>incidence</b> d'un graphe <b>orienté</b> (n sommets numérotés en lignes, m arcs en colonnes), la colonne de l'arc (u → v) contient :`,
opts:[`−1 sur la ligne u, +1 sur la ligne v, 0 ailleurs`,`+1 sur la ligne u, −1 sur la ligne v, 0 ailleurs`,`+1 sur les lignes u et v, 0 ailleurs`,`u et v en clair`],
ans:0,
exp:`<div class="why">Convention du cours : pour chaque arc, <b>−1 à l'origine</b> (l'arc « part » de u) et <b>+1 à l'arrivée</b> (l'arc « arrive » en v), 0 partout ailleurs.</div>
<ul><li>+1/+1 aux deux extrémités est la version <b>non orientée</b> (« on met +1 là où auparavant on mettait +1 ou −1 »).</li></ul>`},

{id:"G16", topic:"Représentations matricielles", type:"qcm", diff:2,
q:`Et dans la matrice d'incidence d'un graphe <b>non orienté</b>, la colonne de l'arête {u, v} contient :`,
opts:[`+1 sur les lignes u et v, 0 ailleurs`,`−1 et +1 (selon l'origine)`,`2 sur la ligne u`,`+1 sur la ligne min(u,v) uniquement`],
ans:0,
exp:`<div class="why">Le cours le dit mot pour mot : « Dans un tel graphe, il n'y a plus de notion d'origine et d'arrivée. On met donc <b>+1 là où auparavant on mettait +1 ou −1</b>, et 0 ailleurs. »</div>
<div class="trap-note">Question de cours quasi certaine : la différence orienté (−1/+1) vs non orienté (+1/+1).</div>`},

{id:"G17", topic:"Représentations matricielles", type:"qcm", diff:3,
q:`${GD}<br>Dans la matrice d'adjacence M (lignes = origine, colonnes = destination), que vaut la <b>ligne du sommet 2</b> (colonnes 1…6) ?`,
opts:[`0 1 0 1 1 0`,`0 0 0 1 1 0`,`1 1 0 1 1 0`,`0 1 0 0 1 0`],
ans:0,
exp:`<div class="why">Le sommet 2 a pour successeurs : <b>2</b> (boucle), <b>4</b> et <b>5</b>. Donc M[2][2]=1, M[2][4]=1, M[2][5]=1 → ligne <b>0 1 0 1 1 0</b>.</div>
<ul><li>« 0 0 0 1 1 0 » oublie la <b>boucle</b> : M[2][2] doit valoir 1.</li><li>« 1 1 0 1 1 0 » ajouterait un arc (2,1) qui n'existe pas — (1,2) existe, c'est M[1][2], pas M[2][1] !</li></ul>
<div class="trap-note">Deux pièges en un : la boucle sur la diagonale, et le sens des arcs (ligne = origine).</div>`},

{id:"G18", topic:"Forêts & arbres (théorème)", type:"qcm", diff:1,
q:`D'après le cours, un graphe non orienté <b>acyclique</b> est appelé…`,
opts:["Une forêt","Un arbre","Un graphe complet","Un DAG enraciné"],
ans:0,
exp:`<div class="why">« Un graphe non orienté acyclique est une <b>forêt</b>. Un graphe non orienté <b>connexe</b> acyclique est un <b>arbre</b>. »</div>
<ul><li>Il manque la connexité pour pouvoir dire « arbre ».</li></ul>`},

{id:"G19", topic:"Forêts & arbres (théorème)", type:"vf", diff:1,
q:`<b>Vrai ou Faux</b> — Tout arbre est une forêt.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Un arbre est acyclique, donc c'est une forêt (à une seule composante connexe).</div>`},

{id:"G20", topic:"Forêts & arbres (théorème)", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — Toute forêt est un arbre.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Une forêt peut avoir plusieurs composantes connexes (plusieurs « arbres ») : elle n'est alors pas connexe, donc pas un arbre. C'est le cas (c) du tableau du TD 6 : acyclique mais non connexe → forêt ✔, arbre ✘.</div>
<div class="trap-note">Le tableau « Graphe / Forêt / Arbre » du TD 6 est un grand classique : cochez forêt dès que c'est acyclique, et arbre seulement si EN PLUS c'est connexe.</div>`},

{id:"G21", topic:"Forêts & arbres (théorème)", type:"fill", diff:2,
q:`Un arbre possède <b>8 sommets</b>. Combien a-t-il d'<b>arêtes</b> ?`,
accept:["7"], placeholder:"un nombre",
ans:"7",
exp:`<div class="why">Théorème du cours : G est un arbre ⟺ G est connexe et <b>|A| = |S| − 1</b>. Donc 8 − 1 = <b>7</b> arêtes.</div>
<div class="trap-note">Réflexe à avoir : arbre à n sommets ⇒ exactement n−1 arêtes (et réciproquement avec connexe OU acyclique).</div>`},

{id:"G22", topic:"Forêts & arbres (théorème)", type:"vf", diff:4, trap:true,
q:`<b>Vrai ou Faux</b> — Il existe un graphe non orienté <b>acyclique</b>, avec <b>|A| = |S| − 1</b>, qui n'est <b>pas connexe</b>.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux — impossible.</b> D'après le théorème du cours (équivalence 5) : « G est acyclique et |A| = |S| − 1 » ⟺ « G est un arbre » — donc G est forcément connexe.</div>
<ul><li>Intuition : une forêt à k composantes possède |S| − k arêtes. Si |A| = |S| − 1 alors k = 1 → connexe.</li></ul>
<div class="trap-note">Piège de niveau examen : on croit pouvoir « casser » la connexité en gardant n−1 arêtes sans cycle. Le théorème dit que non : 2 des 3 propriétés (connexe / acyclique / n−1 arêtes) impliquent toujours la troisième.</div>`},

{id:"G23", topic:"Forêts & arbres (théorème)", type:"qcm", diff:3,
q:`D'après le théorème des propriétés des arbres, si G est un arbre et qu'on lui <b>ôte une arête quelconque</b>, alors :`,
opts:[`Le graphe résultant n'est plus connexe`,`Le graphe résultant contient un cycle`,`Le graphe reste un arbre`,`Cela dépend de l'arête choisie`],
ans:0,
exp:`<div class="why">Propriété 3 du théorème : « G est connexe, mais si une arête quelconque est ôtée de A, le graphe résultant <b>n'est plus connexe</b> ». Chaque arête d'un arbre est un « pont ».</div>
<ul><li>Ajouter (et non ôter) une arête crée un cycle (propriété 6) — ne pas inverser les deux !</li><li>« Dépend de l'arête » : non, c'est vrai pour TOUTE arête, c'est la force du théorème.</li></ul>`},

{id:"G24", topic:"Forêts & arbres (théorème)", type:"qcm", diff:4, trap:true,
q:`Un graphe non orienté G possède <b>6 sommets, 5 arêtes</b>, et contient <b>un cycle</b>. Que peut-on en déduire ?`,
opts:[`G n'est pas connexe (et n'est pas un arbre)`,`G est un arbre car |A| = |S| − 1`,`G est connexe mais pas un arbre`,`C'est impossible : 5 arêtes ne peuvent pas former de cycle`],
ans:0,
exp:`<div class="why">|A| = |S| − 1 = 5, mais G contient un cycle → G n'est pas acyclique → <b>pas un arbre</b>. Or le théorème dit : connexe + |A| = |S| − 1 ⟺ arbre. Si G était connexe avec 5 arêtes, il serait un arbre, donc acyclique — contradiction. Conclusion : <b>G n'est pas connexe</b>.</div>
<ul><li>Option 2 : avoir n−1 arêtes ne suffit JAMAIS seul ; il faut aussi connexe ou acyclique.</li><li>Option 4 : 3 arêtes suffisent déjà pour un cycle (triangle).</li></ul>
<div class="trap-note">Raisonnement par l'absurde via le théorème : exactement le style de question « réfléchir plutôt que réciter ».</div>`},

{id:"G25", topic:"Représentations matricielles", type:"match", diff:2,
q:`Associez chaque représentation d'un graphe à sa description (cours 6).`,
left:["Liste de successeurs","Matrice d'adjacence","Matrice d'incidence"],
right:["n×n : M[i][j] = 1 si arc de i vers j","n lignes × m colonnes : −1 origine, +1 arrivée","pour chaque sommet, la liste de ses voisins sortants"],
ans:[2,0,1],
exp:`<div class="why">Les trois représentations du cours 6 : <b>liste de successions</b> (chaque sommet → ses successeurs), <b>matrice d'adjacence</b> (sommets × sommets), <b>matrice d'incidence</b> (sommets × arcs avec −1/+1).</div>
<div class="trap-note">Retenez les dimensions : adjacence n×n, incidence n×m.</div>`},

{id:"G26", topic:"Représentations matricielles", type:"qcm", diff:3,
q:`Dans la matrice d'incidence d'un graphe <b>orienté</b> (sans boucle), combien de valeurs <b>non nulles</b> contient chaque <b>colonne</b> ?`,
opts:[`Exactement 2 : un −1 et un +1`,`Exactement 1`,`Entre 1 et n`,`Exactement n − 1`],
ans:0,
exp:`<div class="why">Chaque colonne représente UN arc : il a une origine (−1) et une arrivée (+1) → exactement <b>2 cases non nulles</b>.</div>
<ul><li>C'est un bon moyen de <i>vérifier</i> votre matrice d'incidence à l'examen : chaque colonne doit sommer à 0 (orienté) ou contenir deux +1 (non orienté).</li></ul>`},

{id:"G27", topic:"Connexité & composantes", type:"fill", diff:2,
q:`${GU}<br>Combien ce graphe possède-t-il de <b>composantes connexes</b> ?`,
accept:["3","trois"], placeholder:"un nombre",
ans:"3",
exp:`<div class="why"><b>3</b> composantes : {1,2,5}, {3,6} et {4}. Le sommet isolé 4 compte pour une composante à lui seul.</div>
<div class="trap-note">Erreur fréquente : oublier qu'un sommet isolé forme une composante connexe à part entière.</div>`},

{id:"G28", topic:"Degrés & chemins", type:"qcm", diff:3,
q:`${GD}<br>Quel est le couple (degré sortant, degré entrant) du sommet <b>4</b> ?`,
opts:["(2, 2)","(1, 2)","(2, 1)","(3, 1)"],
ans:0,
exp:`<div class="why">Sortant : (4,1) et (4,5) → 2. Entrant : (2,4) et (5,4) → 2. Donc <b>(2, 2)</b>, degré total 4.</div>
<ul><li>Vérifiez arc par arc dans la liste : (1,2),(2,2),(2,4),(2,5),(4,1),(4,5),(5,4),(6,3). Le sommet 4 apparaît 2 fois en première position (sortant) et 2 fois en seconde (entrant).</li></ul>`},

{id:"G29", topic:"Connexité & composantes", type:"qcm", diff:2,
q:`Un graphe orienté est <b>fortement connexe</b> si :`,
opts:[`Chaque sommet est accessible à partir de n'importe quel autre`,`Il existe un sommet depuis lequel tous les autres sont accessibles`,`Son graphe non orienté sous-jacent est connexe`,`Il contient au moins un circuit`],
ans:0,
exp:`<div class="why">Définition du cours : « chaque sommet est accessible à partir de n'importe quel autre » — accessibilité dans <b>tous les sens</b>, pour <b>toutes</b> les paires.</div>
<ul><li>Option 2 (une seule source) est bien plus faible.</li><li>Option 3 décrit la connexité « simple », pas la forte connexité : un graphe peut être connexe au sens non orienté sans être fortement connexe (ex. 6→3 seul).</li></ul>`},

{id:"G30", topic:"Connexité & composantes", type:"qcm", diff:3,
q:`${GD}<br>Pourquoi {1, 2, 4, 5} forme-t-il une composante <b>fortement</b> connexe ?`,
opts:[`Parce que 1→2→4→1 et 4→5→4 sont des circuits qui rendent ces sommets mutuellement accessibles`,`Parce que ces sommets ont tous un degré ≥ 2`,`Parce qu'ils sont reliés entre eux par au moins une arête chacun`,`Parce que le sommet 2 possède une boucle`],
ans:0,
exp:`<div class="why">Il faut l'accessibilité <b>mutuelle</b> : le circuit 1→2→4→1 relie 1, 2, 4 dans les deux sens ; le circuit 4→5→4 y intègre 5. Tout sommet de l'ensemble peut atteindre tout autre et réciproquement.</div>
<ul><li>Le degré ou la simple présence d'arcs ne suffisent pas : 6→3 relie 6 et 3, mais {3,6} n'est pas une CFC (pas de retour).</li><li>La boucle (2,2) n'apporte rien à la connexité entre sommets distincts.</li></ul>`},

{id:"G31", topic:"Définitions de base", type:"qcm", diff:2,
q:`G' = (S', A') est un <b>sous-graphe</b> de G = (S, A) si :`,
opts:["S' ⊆ S et A' ⊆ A","S' ⊆ S et A' = A","S' = S et A' ⊆ A obligatoirement","S' ⊆ A et A' ⊆ S"],
ans:0,
exp:`<div class="why">Définition du cours : « G' est un sous-graphe de G si <b>S' ⊆ S</b> et <b>A' ⊆ A</b> » — on garde une partie des sommets et une partie des arcs.</div>
<ul><li>L'option 3 (tous les sommets gardés) décrit un sous-graphe <i>couvrant</i>, cas particulier — utile plus tard pour « l'arbre couvrant » du chapitre glouton.</li></ul>`},

{id:"G32", topic:"Connexité & composantes", type:"vf", diff:3,
q:`${GD}<br><b>Vrai ou Faux</b> — {3} et {6} sont deux CFC distinctes, <i>bien que</i> l'arc (6,3) existe.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> 6 atteint 3 (arc direct) mais 3 n'atteint jamais 6 (3 n'a aucun arc sortant). L'accessibilité n'est pas mutuelle → chacun reste seul dans sa CFC.</div>
<div class="trap-note">Un arc dans un seul sens ne fusionne JAMAIS deux CFC. Il faut un chemin aller ET retour.</div>`},

{id:"G33", topic:"Connexité & composantes", type:"qcm", diff:4, trap:true,
q:`${GD}<br>On <b>supprime la boucle (2,2)</b>. Qu'arrive-t-il aux composantes fortement connexes ?`,
opts:[`Rien : elles restent {1,2,4,5}, {3}, {6}`,`{1,2,4,5} éclate en {1}, {2}, {4,5}`,`2 devient un sommet isolé`,`{3} et {6} fusionnent`],
ans:0,
exp:`<div class="why">Une boucle ne sert à rien pour la forte connexité entre sommets <i>distincts</i> : 2 reste sur le circuit 1→2→4→1. Les CFC sont <b>inchangées</b>.</div>
<ul><li>2 garde les arcs (1,2), (2,4), (2,5) : il n'est pas isolé.</li><li>Rien ne change côté 3 et 6.</li></ul>
<div class="trap-note">Les boucles influencent le <b>degré</b> (−2 ici pour le sommet 2) mais pas la connexité. Deux notions à ne pas mélanger.</div>`},

{id:"G34", topic:"Forêts & arbres (théorème)", type:"qcm", diff:3,
q:`Tableau du TD 6 : un graphe <b>acyclique mais non connexe</b> doit être classé comme…`,
opts:[`Forêt : oui — Arbre : non`,`Forêt : non — Arbre : non`,`Forêt : oui — Arbre : oui`,`Forêt : non — Arbre : oui`],
ans:0,
exp:`<div class="why">Acyclique ⇒ <b>forêt</b>. Pour être un <b>arbre</b> il faudrait EN PLUS la connexité → ici non. C'est le cas type (c) du TD 6.</div>
<ul><li>Les 3 cas du tableau : ① connexe + acyclique → forêt ✔ arbre ✔ ; ② contient un cycle → ✘ ✘ ; ③ acyclique non connexe → ✔ ✘.</li></ul>`},

{id:"G35", topic:"Forêts & arbres (théorème)", type:"fill", diff:3,
q:`Un <b>arbre</b> possède <b>12 arêtes</b>. Combien a-t-il de sommets ?`,
accept:["13"], placeholder:"un nombre",
ans:"13",
exp:`<div class="why">|A| = |S| − 1 ⟹ |S| = |A| + 1 = <b>13</b>.</div>
<div class="trap-note">La formule marche dans les deux sens — vérifiez juste QUI vaut « l'autre moins 1 » : ce sont les arêtes qui sont une de moins.</div>`},

{id:"G36", topic:"Forêts & arbres (théorème)", type:"qcm", diff:4, trap:true,
q:`Dans un graphe non orienté G, on découvre <b>deux chemins élémentaires différents</b> reliant u à v. Que peut-on conclure ?`,
opts:[`G n'est pas un arbre (il contient un cycle)`,`G est connexe donc c'est un arbre`,`G est une forêt`,`Rien : c'est le cas dans tout graphe connexe`],
ans:0,
exp:`<div class="why">Propriété 2 du théorème : dans un arbre, deux sommets quelconques sont reliés par un <b>unique</b> chemin élémentaire. Deux chemins distincts entre u et v ⇒ leurs différences ferment un <b>cycle</b> ⇒ G n'est pas un arbre (ni une forêt).</div>
<ul><li>Option 4 : faux — dans un arbre (qui est connexe) le chemin est unique.</li></ul>
<div class="trap-note">« Unique chemin élémentaire » est LA caractérisation la plus utile pour les questions de raisonnement : 2 chemins = 1 cycle.</div>`},

{id:"G37", topic:"Représentations matricielles", type:"qcm", diff:2,
q:`${GD}<br>Dans la représentation par <b>liste de successeurs</b>, quelle est la liste du sommet <b>2</b> ?`,
opts:["2, 4, 5","4, 5","1, 4, 5","1, 2, 4, 5"],
ans:0,
exp:`<div class="why">Successeurs de 2 = sommets v tels que l'arc (2, v) existe : (2,2), (2,4), (2,5) → liste <b>2, 4, 5</b> (la boucle met 2 dans sa propre liste).</div>
<ul><li>1 n'est pas successeur de 2 : l'arc est (1,2), dans l'autre sens — 1 est un <i>prédécesseur</i>.</li></ul>`},

{id:"G38", topic:"Représentations matricielles", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — La matrice d'adjacence d'un graphe <b>non orienté</b> est symétrique (M[i][j] = M[j][i]).`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Une arête {i, j} n'a pas de sens : elle rend i adjacent à j ET j adjacent à i → M[i][j] = M[j][i] = 1.</div>
<ul><li>Pour un graphe <b>orienté</b> en revanche, la matrice n'a aucune raison d'être symétrique : (1,2) ∈ A n'implique pas (2,1) ∈ A.</li></ul>
<div class="trap-note">Astuce d'examen : si on vous donne une matrice symétrique sans précision, pensez « non orienté » ; une matrice asymétrique trahit un graphe orienté.</div>`},

{id:"G39", topic:"Représentations matricielles", type:"fill", diff:3,
q:`${GD}<br>Combien de <b>1</b> contient la matrice d'adjacence complète de ce graphe ?`,
accept:["8","huit"], placeholder:"un nombre",
ans:"8",
exp:`<div class="why">Un « 1 » par arc, et il y a <b>8 arcs</b> : (1,2), (2,2), (2,4), (2,5), (4,1), (4,5), (5,4), (6,3). La boucle (2,2) occupe une seule case (sur la diagonale).</div>
<div class="trap-note">Nombre de 1 dans la matrice d'adjacence d'un graphe orienté = nombre d'arcs, boucles comprises (1 case chacune).</div>`},

{id:"G40", topic:"Degrés & chemins", type:"fill", diff:1,
q:`${GD}<br>Quelle est la <b>longueur</b> du chemin (2, 5, 4) ?`,
accept:["2","deux"], placeholder:"un nombre",
ans:"2",
exp:`<div class="why">La longueur d'un chemin = son nombre d'<b>arcs</b> : (2,5) puis (5,4) → longueur <b>2</b>, bien que le chemin traverse 3 sommets.</div>
<div class="trap-note">3 sommets ⇒ 2 arcs. Compter les sommets au lieu des arcs est l'erreur la plus banale (et la plus coûteuse) du chapitre.</div>`},
];
Q.forEach(q=>{q.ch=1; window.QUESTIONS.push(q);});
})();
