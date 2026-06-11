/* ============================================================
   Chapitre 3 — Plus courts chemins
   (PlusCourtChemin.pdf : Dijkstra, Bellman-Ford, TD corrigé)
   ============================================================ */
(function(){
const M = '<defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8b96b8"/></marker></defs>';
const N = (x,y,t)=>`<circle cx="${x}" cy="${y}" r="17" fill="rgba(108,123,255,.16)" stroke="#7c8cff" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">${t}</text>`;
const E = (x1,y1,x2,y2,lx,ly,w,dir)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b96b8" stroke-width="1.5" ${dir?'marker-end="url(#ar2)"':''}/><text x="${lx}" y="${ly}" font-size="12.5" font-weight="bold" fill="#f0b429">${w}</text>`;

/* Dijkstra exemple 1 (orienté, source A) */
const G_DJ1 = `<svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg">${M}
${E(55,118,154,60,90,75,"10",1)}
${E(56,142,153,203,90,190,"5",1)}
${E(188,50,312,50,248,42,"1",1)}
${E(162,67,162,193,150,130,"2",1)}
${E(178,193,178,67,191,130,"3",1)}
${E(185,198,318,64,262,140,"9",1)}
${E(188,210,312,210,248,202,"2",1)}
${E(330,193,330,67,343,130,"6",1)}
<path d="M 313 218 C 220 260, 90 230, 47 148" fill="none" stroke="#8b96b8" stroke-width="1.5" marker-end="url(#ar2)"/><text x="170" y="252" font-size="12.5" font-weight="bold" fill="#f0b429">7</text>
<path d="M 343 66 C 365 110, 365 160, 348 195" fill="none" stroke="#8b96b8" stroke-width="1.5" marker-end="url(#ar2)"/><text x="368" y="133" font-size="12.5" font-weight="bold" fill="#f0b429">4</text>
${N(40,130,"A")}${N(170,50,"B")}${N(330,50,"C")}${N(170,210,"E")}${N(330,210,"D")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">Exemple 1 du cours (orienté, source A) : A→B(10), A→E(5), B→C(1), B→E(2), E→B(3), E→C(9), E→D(2), D→C(6), D→A(7), C→D(4).</p>`;

/* Dijkstra exemple 2 (non orienté, source E) */
const G_DJ2 = `<svg viewBox="0 0 500 270" xmlns="http://www.w3.org/2000/svg">${M}
${E(53,118,156,58,92,78,"3",0)}
${E(53,142,156,202,92,186,"1",0)}
${E(170,67,170,193,158,130,"1",0)}
${E(187,50,313,50,248,42,"3",0)}
${E(184,196,316,64,262,140,"3",0)}
${E(187,210,313,210,248,202,"5",0)}
${E(330,67,330,193,343,130,"1",0)}
${E(346,58,425,118,396,78,"3",0)}
${E(346,202,425,142,396,186,"1",0)}
${N(40,130,"E")}${N(170,50,"A")}${N(330,50,"C")}${N(170,210,"B")}${N(330,210,"D")}${N(440,130,"S")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">Exemple 2 du cours (non orienté, source E) : E–A(3), E–B(1), A–B(1), A–C(3), B–C(3), B–D(5), C–D(1), C–S(3), D–S(1).</p>`;

/* Table Dijkstra du TD (graphe 1) */
const T_TD1 = `<table>
<tr><th>Sommets visités</th><th>s</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th><th>g</th><th>h</th></tr>
<tr><td>{s}</td><td>0</td><td>7</td><td><b>3</b></td><td>4</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>{s,b}</td><td>0</td><td>5</td><td>3</td><td><b>4</b></td><td>∞</td><td>∞</td><td>∞</td><td>11</td><td>∞</td></tr>
<tr><td>{s,b,c}</td><td>0</td><td><b>5</b></td><td>3</td><td>4</td><td>7</td><td>∞</td><td>∞</td><td>11</td><td>∞</td></tr>
<tr><td>{s,b,c,a}</td><td>0</td><td>5</td><td>3</td><td>4</td><td>7</td><td><b>6</b></td><td>∞</td><td>11</td><td>∞</td></tr>
<tr><td>{s,b,c,a,e}</td><td>0</td><td>5</td><td>3</td><td>4</td><td><b>7</b></td><td>6</td><td>8</td><td>9</td><td>∞</td></tr>
<tr><td>{s,b,c,a,e,d}</td><td>0</td><td>5</td><td>3</td><td>4</td><td>7</td><td>6</td><td><b>8</b></td><td>9</td><td>13</td></tr>
<tr><td>{s,b,c,a,e,d,f}</td><td>0</td><td>5</td><td>3</td><td>4</td><td>7</td><td>6</td><td>8</td><td><b>9</b></td><td>10</td></tr>
<tr><td>Distance finale</td><td>0</td><td>5</td><td>3</td><td>4</td><td>7</td><td>6</td><td>8</td><td>9</td><td>10</td></tr>
</table>`;

/* Table Bellman-Ford du TD (graphe 2) */
const T_TD2 = `<table>
<tr><th>Étape</th><th>s</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th></tr>
<tr><td>0</td><td>0</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>−2</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>2</td><td>0</td><td>−1</td><td>−2</td><td>−1</td><td>2</td><td>4</td></tr>
<tr><td>3</td><td>0</td><td>−1</td><td>−2</td><td>−3</td><td>2</td><td>1</td></tr>
<tr><td>4</td><td>0</td><td>−1</td><td>−2</td><td>−4</td><td>2</td><td>1</td></tr>
<tr><td>5</td><td>0</td><td>−1</td><td>−2</td><td>−4</td><td>2</td><td>1</td></tr>
<tr><td>6</td><td>0</td><td>−1</td><td>−2</td><td>−4</td><td>2</td><td>1</td></tr>
</table><p style="font-size:.85rem;color:var(--txt3)">Table de Bellman-Ford du TD (graphe aux poids quelconques, source s).</p>`;

const Q = [

{id:"P01", topic:"Notions & conditions d'application", type:"qcm", diff:1,
q:`L'algorithme de <b>Dijkstra</b> s'applique pour trouver les plus courts chemins à condition que :`,
opts:[`Tous les poids des arcs soient positifs`,`Le graphe soit non orienté`,`Le graphe soit acyclique`,`Le graphe soit fortement connexe`],
ans:0,
exp:`<div class="why">Le cours classe les cas : « Arcs de poids <b>positifs</b> : algorithme de Dijkstra (source unique) ». L'orientation n'est pas une contrainte (le cours le déroule sur un graphe orienté en exemple 1 ET un non orienté en exemple 2).</div>
<div class="trap-note">Retenez le tableau : positifs → Dijkstra · quelconques → Bellman-Ford · tous les couples → Floyd-Warshall · cycle négatif → pas de PCC.</div>`},

{id:"P02", topic:"Notions & conditions d'application", type:"qcm", diff:1,
q:`Le graphe contient des arcs de <b>poids négatifs</b> (mais aucun cycle de poids négatif). Pour les plus courts chemins depuis une source unique, on utilise :`,
opts:["Bellman-Ford","Dijkstra","Kruskal","Une recherche en largeur"],
ans:0,
exp:`<div class="why">« Arcs de poids quelconques : algorithme de <b>Bellman-Ford</b> (source unique) ». Dijkstra n'offre aucune garantie avec des poids négatifs.</div>
<ul><li>Kruskal construit un arbre couvrant minimal — problème complètement différent (chapitre glouton).</li></ul>`},

{id:"P03", topic:"Notions & conditions d'application", type:"qcm", diff:2,
q:`Pour calculer les plus courts chemins entre <b>tous les couples de sommets</b> (poids quelconques), le cours cite :`,
opts:["Floyd-Warshall","Bellman-Ford","Dijkstra","Prim"],
ans:0,
exp:`<div class="why">« Algorithme de <b>Floyd-Warshall</b> (tous les PCC) ». Bellman-Ford et Dijkstra sont à <i>source unique</i>.</div>
<div class="trap-note">« source unique » vs « tous les couples » : lisez bien la question d'examen avant de nommer un algorithme.</div>`},

{id:"P04", topic:"Cycles négatifs & cas limites", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — Si le graphe contient un circuit de longueur négative accessible, alors certains plus courts chemins n'existent pas.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Le cours est catégorique : « Circuits de longueur négative : <b>pas de plus courts chemins</b> ». En parcourant le circuit en boucle, on diminue la longueur indéfiniment → pas de minimum.</div>`},

{id:"P05", topic:"Notions & conditions d'application", type:"qcm", diff:2,
q:`Pourquoi un plus court chemin <b>élémentaire</b> entre s et t comporte-t-il au plus <b>n − 1 arcs</b> ?`,
opts:[`Un chemin élémentaire visite chaque sommet au plus une fois → au plus n sommets → au plus n−1 arcs`,`Parce que le graphe a au plus n−1 arcs`,`Parce que Dijkstra effectue n−1 itérations`,`C'est une convention sans justification`],
ans:0,
exp:`<div class="why">Raisonnement du cours : élémentaire = chaque sommet apparaît au plus une fois ⇒ au plus n sommets dans le chemin ⇒ au plus <b>n−1 arcs</b>. C'est ce qui borne le nombre d'itérations de Bellman-Ford.</div>
<ul><li>Le graphe lui-même peut avoir beaucoup plus de n−1 arcs (jusqu'à n² environ) — option 2 absurde.</li></ul>`},

{id:"P06", topic:"Complexités", type:"qcm", diff:1,
q:`Quelle est la complexité de l'algorithme de <b>Bellman-Ford</b> (n sommets, m arcs) ?`,
opts:["O(m × n)","O(n)","O(m + n)","O(n³)"],
ans:0,
exp:`<div class="why">« À l'étape i, on considère chaque arc de G une fois. Complexité : <b>O(m × n)</b> » — n−1 étapes × m arcs. (Le second support note la même chose O(np) avec p = nombre d'arcs.)</div>
<div class="trap-note">Question quasi garantie à l'examen. Sachez la JUSTIFIER : (n−1) passes, chaque passe relâche les m arcs.</div>`},

{id:"P07", topic:"Notions & conditions d'application", type:"qcm", diff:2,
q:`D'après le cours, Bellman-Ford et Floyd-Warshall utilisent le principe de :`,
opts:["La programmation dynamique","La stratégie gloutonne","La récursivité non mémoïsée","Le tri topologique"],
ans:0,
exp:`<div class="why">Phrase exacte du cours : ils « utilisent le principe de la <b>programmation dynamique</b> » — sous-problèmes OPT(i, v) stockés et réutilisés.</div>
<ul><li>Dijkstra, lui, est de nature gloutonne (il fixe à chaque étape le sommet de plus petit poids — meilleur choix local).</li></ul>
<div class="trap-note">Cette passerelle entre les chapitres 3 et 5 fait une excellente question de synthèse.</div>`},

{id:"P08", topic:"Notions & conditions d'application", type:"qcm", diff:3,
q:`Le TD indique que pour un graphe <b>acyclique</b> (3ᵉ graphe), on peut utiliser « l'algorithme linéaire ». Quelle en est la clé ?`,
opts:[`Traiter les sommets dans l'ordre d'un tri topologique`,`Trier les arcs par poids croissant`,`Supprimer les arcs négatifs`,`Répéter n−1 fois la relaxation`],
ans:0,
exp:`<div class="why">Corrigé du TD : « Le troisième graphe est acyclique, on peut donc utiliser l'algorithme linéaire en utilisant le <b>tri topologique</b> suivant : 1, 2, 4, 3, 5, 6, 7 ». Chaque sommet est traité après tous ses prédécesseurs → une seule passe suffit.</div>
<ul><li>Répéter n−1 fois (option 4) est le Bellman-Ford général : correct mais pas linéaire — l'acyclicité permet de faire mieux.</li></ul>`},

{id:"P09", topic:"Dijkstra : déroulement", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — Dans Dijkstra, une fois qu'un sommet est « fixé » (sélectionné comme minimum), sa distance ne change plus jamais.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai</b> — c'est le cœur de la méthode de la table du cours : à chaque étape on encadre le minimum et sa colonne est terminée (les lignes suivantes affichent « • »).</div>
<ul><li>Cette garantie repose sur les poids positifs : aucun chemin futur ne pourra raccourcir un sommet déjà fixé. (Avec des poids négatifs, elle s'effondre — d'où Bellman-Ford.)</li></ul>`},

{id:"P10", topic:"Dijkstra : déroulement", type:"qcm", diff:2,
q:`À la fin de Dijkstra, si on ne garde que les flèches « d'où l'on vient » (les pères), on obtient :`,
opts:[`Un arbre (graphe sans cycle) : l'arborescence des plus courts chemins`,`Un cycle hamiltonien`,`Le graphe complet`,`Une matrice d'incidence`],
ans:0,
exp:`<div class="why">Conclusion du cours après l'exemple 1 : « Si l'on ne considère que les flèches soulignées, on obtient un <b>arbre</b>, un graphe sans cycle ». Le TD demande d'ailleurs « une <b>arborescence</b> de plus courts chemins ».</div>`},

{id:"P11", topic:"Dijkstra : déroulement", type:"qcm", diff:2,
q:`${G_DJ1}<br>Dijkstra depuis A. Après avoir fixé A (0), quel sommet est fixé <b>en deuxième</b> ?`,
opts:[`E avec la distance 5`,`B avec la distance 10`,`D avec la distance 7`,`C avec la distance 9`],
ans:0,
exp:`<div class="why">Depuis A on relâche : B = 10<sub>A</sub>, E = 5<sub>A</sub>. Le minimum non fixé est <b>E (5)</b> — « On se place de nouveau au sommet de plus petit poids, ici E » (cours).</div>
<div class="trap-note">Toujours choisir LE MINIMUM GLOBAL parmi les non-fixés, pas le dernier sommet mis à jour.</div>`},

{id:"P12", topic:"Dijkstra : déroulement", type:"fill", diff:3,
q:`${G_DJ1}<br>Déroulez Dijkstra depuis A jusqu'au bout. Quelle est la <b>distance finale de C</b> ?`,
accept:["9"], placeholder:"un nombre", ans:"9",
exp:`<div class="why">Trace du cours : A=0 → E=5 → D=7 (5+2) → B=8 (5+3) → C : min(14 via E, 13 via D, <b>9 via B</b> = 8+1) → <b>C = 9</b>.</div>
<ul><li>La table du cours : C passe de ∞ → 14<sub>E</sub> → 13<sub>D</sub> → 9<sub>B</sub>.</li></ul>
<div class="trap-note">C est mis à jour TROIS fois. Ne vous arrêtez pas à la première valeur venue : seule la valeur au moment de la fixation compte.</div>`},

{id:"P13", topic:"Dijkstra : déroulement", type:"qcm", diff:3,
q:`${G_DJ1}<br>Quel est le plus court <b>chemin</b> de A vers C (et pas seulement sa longueur) ?`,
opts:[`A → E → B → C (5 + 3 + 1 = 9)`,`A → B → C (10 + 1 = 11)`,`A → E → C (5 + 9 = 14)`,`A → E → D → C (5 + 2 + 6 = 13)`],
ans:0,
exp:`<div class="why">On remonte les pères depuis C : C ← B (9<sub>B</sub>), B ← E (8<sub>E</sub>), E ← A (5<sub>A</sub>) → chemin <b>A, E, B, C</b> de longueur 9. Les trois autres chemins existent mais sont plus longs (11, 14, 13).</div>
<div class="trap-note">Les indices en exposant de la table (9<sub>B</sub>) servent exactement à ça : reconstruire le chemin en remontant. Apprenez à les lire.</div>`},

{id:"P14", topic:"Dijkstra : déroulement", type:"qcm", diff:3,
q:`${G_DJ1}<br>Dans la table du cours, B vaut d'abord 10<sub>A</sub> puis devient 8<sub>E</sub>. Que s'est-il passé ?`,
opts:[`Lors du traitement de E, le chemin A→E→B (5+3=8) s'est révélé meilleur que l'arc direct A→B (10)`,`Une erreur du cours : une distance ne peut pas diminuer`,`B a été fixé deux fois`,`L'arc A→B a été supprimé du graphe`],
ans:0,
exp:`<div class="why">C'est la <b>relaxation</b> : tant qu'un sommet n'est pas fixé, sa distance peut s'améliorer quand on traite un nouveau sommet. En examinant E (fixé à 5), l'arête E→B de poids 3 donne 5+3 = 8 < 10 → on remplace, et on note la provenance : 8<sub>E</sub>.</div>
<ul><li>Une distance d'un sommet <i>non fixé</i> peut diminuer ; celle d'un sommet <i>fixé</i> jamais (poids positifs).</li></ul>`},

{id:"P15", topic:"Dijkstra : déroulement", type:"fill", diff:2,
q:`${G_DJ2}<br>Dijkstra depuis E (exemple 2 du cours). Quelle est la <b>distance finale de S</b> ?`,
accept:["6"], placeholder:"un nombre", ans:"6",
exp:`<div class="why">Trace du cours : E=0, B=1<sub>E</sub>, A=2<sub>B</sub>, C=4<sub>B</sub>, D=5<sub>C</sub>, puis S = min(7 via C, <b>6 via D</b> = 5+1) → <b>6</b>.</div>
<ul><li>Chemin complet : E → B → C → D → S = 1 + 3 + 1 + 1 = 6.</li></ul>`},

{id:"P16", topic:"Dijkstra : déroulement", type:"qcm", diff:3,
q:`${G_DJ2}<br>Dans quel <b>ordre</b> les sommets sont-ils fixés par Dijkstra depuis E ?`,
opts:[`E, B, A, C, D, S`,`E, A, B, C, D, S`,`E, B, C, A, D, S`,`E, B, A, D, C, S`],
ans:0,
exp:`<div class="why">E(0) → B(1) → puis parmi {A=2, C=4, D=6} : A(2) → C(4) → D passe à 5 via C → D(5) → S(6). Ordre : <b>E, B, A, C, D, S</b> — exactement les encadrés successifs de la table du cours.</div>
<div class="trap-note">L'ordre de fixation est toujours par distances croissantes (0,1,2,4,5,6) : un bon moyen d'auto-vérifier votre déroulement.</div>`},

{id:"P17", topic:"Dijkstra : déroulement", type:"qcm", diff:3,
q:`${G_DJ2}<br>Quel est le <b>père</b> de D dans l'arborescence des plus courts chemins depuis E ?`,
opts:["C (D = 5 via C)","B (D = 6 via B)","S","E"],
ans:0,
exp:`<div class="why">D est d'abord estimé 6<sub>B</sub> (1+5), puis amélioré 5<sub>C</sub> (4+1) quand C est traité : sa valeur finale est 5<sub>C</sub> → père = <b>C</b>.</div>
<ul><li>L'arête B–D existe mais ne fait pas partie de l'arborescence finale : exister ≠ être optimal.</li></ul>`},

{id:"P18", topic:"Dijkstra : déroulement", type:"fill", diff:3,
q:`Voici la table corrigée du TD (Dijkstra, graphe 1, source s) :${T_TD1}Quelle est la distance finale du sommet <b>h</b> ?`,
accept:["10","dix"], placeholder:"un nombre", ans:"10",
exp:`<div class="why">Dernière ligne du corrigé : h = <b>10</b>. h vaut d'abord 13 (via d), puis 10 quand f est fixé (8 + 2 via l'arc f→h).</div>`},

{id:"P19", topic:"Dijkstra : déroulement", type:"qcm", diff:3,
q:`${T_TD1}D'après le corrigé du TD, le tableau des pères est : a←b, b←s, c←s, d←c, e←a, f←e, g←e, h←f. Quel est le plus court chemin complet de s à <b>h</b> ?`,
opts:[`s → b → a → e → f → h`,`s → c → d → h`,`s → b → g → h`,`s → a → e → f → h`],
ans:0,
exp:`<div class="why">On remonte : h←f, f←e, e←a, a←b, b←s → chemin <b>s, b, a, e, f, h</b> (3 + 2 + 1 + 2 + 2 = 10).</div>
<ul><li>s→c→d→h donne 4+3+6 = 13 : c'est l'estimation intermédiaire, battue ensuite.</li><li>s→a direct coûte 7 ; passer par b (3+2=5) est meilleur, donc a←b.</li></ul>`},

{id:"P20", topic:"Dijkstra : déroulement", type:"qcm", diff:4, trap:true,
q:`${T_TD1}Dans cette table, h vaut <b>13</b> à la ligne {s,b,c,a,e,d} puis <b>10</b> à la ligne suivante. Un étudiant conclut : « la distance d'un sommet peut donc encore diminuer après sa fixation ». Que répondre ?`,
opts:[`Erreur : h n'était PAS encore fixé. Seule la valeur d'un sommet déjà sélectionné (en gras) est définitive`,`Il a raison, Dijkstra peut revenir sur ses choix`,`C'est une faute dans le corrigé du TD`,`Cela ne se produit qu'avec des poids négatifs`],
ans:0,
exp:`<div class="why">À la ligne {s,…,d}, h = 13 n'est qu'une <b>estimation provisoire</b> : h n'est pas dans l'ensemble des sommets visités. Quand f est fixé (8), l'arc f→h donne 8+2 = 10 → mise à jour légitime. h n'est fixé qu'à la toute fin, avec 10.</div>
<div class="trap-note">Distinguez « estimation courante » (peut baisser) et « distance fixée » (définitive). Confondre les deux est l'erreur de compréhension n°1 sur Dijkstra.</div>`},

{id:"P21", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:2,
q:`Dans Bellman-Ford, que représente le sous-problème <b>OPT(i, v)</b> ?`,
opts:[`La longueur minimale d'un chemin de s à v constitué d'AU PLUS i arcs`,`La longueur minimale d'un chemin de s à v constitué d'EXACTEMENT i arcs`,`La distance de v au i-ème sommet`,`Le poids du i-ème arc sur le chemin vers v`],
ans:0,
exp:`<div class="why">Définition du cours : « OPT(i, v) : longueur minimale d'un chemin de s à v constitué de <b>au plus i arcs</b> ».</div>
<div class="trap-note">« Au plus » et non « exactement » — c'est ce qui permet d'écrire OPT(i,v) = OPT(i−1,v) quand le chemin optimal n'utilise pas son i-ème arc. Les copies qui écrivent « exactement » perdent la moitié des points de la question de cours.</div>`},

{id:"P22", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:2,
q:`Comment initialise-t-on la colonne i = 0 de Bellman-Ford ?`,
opts:[`OPT(0, s) = 0 et OPT(0, v) = +∞ pour tout v ≠ s`,`OPT(0, v) = 0 pour tout v`,`OPT(0, v) = w(s, v) pour tout v`,`OPT(0, s) = +∞ et OPT(0, v) = 0`],
ans:0,
exp:`<div class="why">Avec 0 arc, on ne peut atteindre que s lui-même (longueur 0) ; tous les autres sommets sont inaccessibles → <b>+∞</b>.</div>
<ul><li>OPT(0,v) = w(s,v) correspondrait à i = 1 (un arc), pas i = 0.</li></ul>`},

{id:"P23", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:3,
q:`Complétez la récurrence de Bellman-Ford (i ≠ 0) :
<pre>OPT(i, v) = MIN(  ???  ,  MIN<sub>u∈Adj⁻¹(v)</sub>( OPT(i−1, u) + w(u,v) )  )</pre>`,
opts:[`OPT(i−1, v)`,`OPT(i, v−1)`,`OPT(i−1, s)`,`0`],
ans:0,
exp:`<div class="why"><b>OPT(i−1, v)</b> : le cas où le chemin optimal à ≤ i arcs n'utilise en fait que ≤ i−1 arcs (on ne fait « rien de plus »). L'autre terme couvre le cas où le chemin utilise exactement i arcs, en arrivant par un prédécesseur u.</div>
<div class="trap-note">Les deux cas du cours : « si P contient au plus i−1 arcs… / si P contient i arcs, alors il existe un arc (u,v)… ». Cette structure binaire (on prend / on ne prend pas) reviendra à l'identique dans le sac à dos DP.</div>`},

{id:"P24", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:3,
q:`Pour un graphe à <b>6 sommets</b>, combien d'étapes (colonnes après l'initialisation) Bellman-Ford calcule-t-il pour garantir les distances finales ?`,
opts:["5 (i = 1 … n−1)","6","Autant que d'arcs","Une seule si le graphe est connexe"],
ans:0,
exp:`<div class="why">Objectif final = OPT(n−1, v) : un PCC élémentaire a au plus n−1 = <b>5</b> arcs. L'exemple du cours (s, a, b, c, d, e) déroule exactement les colonnes 0 à 5.</div>
<ul><li>Dans cet exemple, la colonne 5 sert encore : d passe de 4 à 3 et a atteint −6 — preuve qu'il faut bien aller jusqu'à n−1.</li></ul>`},

{id:"P25", topic:"Bellman-Ford : récurrence & table", type:"fill", diff:3,
q:`${T_TD2}Quelle est la distance finale du sommet <b>c</b> ?`,
accept:["-4","−4","moins4"], placeholder:"un entier (peut être négatif)", ans:"−4",
exp:`<div class="why">La colonne c évolue : ∞ → −1 (étape 2) → −3 (étape 3) → <b>−4</b> (étape 4), puis se stabilise. Avec des poids négatifs, les distances peuvent être négatives — c'est normal.</div>
<div class="trap-note">c s'améliore à CHAQUE étape : chemins de plus en plus longs en arcs mais de moins en moins coûteux. C'est tout l'intérêt de Bellman-Ford par rapport à Dijkstra.</div>`},

{id:"P26", topic:"Cycles négatifs & cas limites", type:"qcm", diff:3,
q:`${T_TD2}Le corrigé du TD conclut : « il n'y a pas de cycle de poids négatif ». Sur quoi se fonde-t-il ?`,
opts:[`Aucun changement entre la ligne n−1 et la ligne n de la table`,`Toutes les distances finales sont positives`,`Le graphe est connexe`,`La source a une distance nulle`],
ans:0,
exp:`<div class="why">Corrigé : « Comme il n'y a <b>pas de changement entre la ligne n−1 et la ligne n</b>, on sait que le graphe n'a aucun cycle de poids négatif ». Si un cycle négatif existait, les distances continueraient de diminuer à l'étape n.</div>
<ul><li>Option 2 fausse : ici les distances finales sont négatives (a = −1, c = −4) et il n'y a pourtant aucun cycle négatif. Distance négative ≠ cycle négatif !</li></ul>
<div class="trap-note">Le test du cycle négatif = une (n-ième) itération de plus. Question piège favorite : « comment détecter un cycle négatif avec Bellman-Ford ? »</div>`},

{id:"P27", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:4, trap:true,
q:`${T_TD2}À l'étape 2, e vaut 4 ; à l'étape 3, e vaut 1. Comment interpréter cette amélioration ?`,
opts:[`Un chemin utilisant PLUS d'arcs (≤ 3) mais de longueur totale plus faible a été découvert`,`L'algorithme a corrigé une erreur de l'étape 2`,`e a été fixé à 4 puis défixé`,`C'est impossible : une distance ne diminue jamais`],
ans:0,
exp:`<div class="why">OPT(2, e) = 4 : meilleur chemin avec ≤ 2 arcs. OPT(3, e) = 1 : en autorisant 3 arcs, un chemin plus long en arcs mais moins coûteux apparaît (via d : 2 + (−1) = 1). Aucune « erreur » : chaque colonne répond à une question différente (« au plus i arcs »).</div>
<ul><li>Bellman-Ford n'a pas de notion de sommet « fixé » : TOUTES les valeurs peuvent évoluer jusqu'à la colonne n−1.</li></ul>
<div class="trap-note">Comprendre que les colonnes = budgets d'arcs croissants est la clé de toutes les questions de trace Bellman-Ford.</div>`},

{id:"P28", topic:"Bellman-Ford : récurrence & table", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — Dans la version « pour chaque arc (u,v) » de Bellman-Ford, l'ordre dans lequel on considère les arcs change le résultat final.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Le cours l'écrit : « <b>Peu importe l'ordre</b> dans lequel on considère les arcs ». Les valeurs intermédiaires peuvent différer, mais après les n−1 étapes le résultat est identique.</div>`},

{id:"P29", topic:"Complexités", type:"qcm", diff:3,
q:`Pourquoi peut-on réduire la mémoire de Bellman-Ford à <b>deux tableaux 1D</b> (d et d') au lieu d'une table complète d[v][k] ?`,
opts:[`Parce que le calcul de d[…][k] n'utilise que les valeurs d[…][k−1]`,`Parce que le graphe est acyclique`,`Parce que les poids sont positifs`,`On ne peut pas : la table entière est indispensable`],
ans:0,
exp:`<div class="why">Diapo du cours : « Comme on a juste besoin de stocker d[…][k−1] pour calculer d[…][k] » → on garde la colonne précédente (d) et on remplit la nouvelle (d'), puis d ← d'. Mémoire O(n) au lieu de O(n²).</div>
<div class="trap-note">Le même argument exactement optimise le sac à dos DP (garder la colonne k−1). Une seule idée à retenir pour deux chapitres.</div>`},

{id:"P30", topic:"Cycles négatifs & cas limites", type:"qcm", diff:4, trap:true,
q:`Sur le graphe 2 du TD (poids dont certains négatifs, ex. s→b = −2), un étudiant applique <b>Dijkstra</b> au lieu de Bellman-Ford. Quel est le risque ?`,
opts:[`Dijkstra peut fixer un sommet trop tôt avec une distance non optimale : le résultat n'est plus garanti`,`Aucun : Dijkstra est juste plus lent`,`Dijkstra boucle indéfiniment`,`Dijkstra refuse de démarrer`],
ans:0,
exp:`<div class="why">La correction de Dijkstra repose sur : « le sommet de plus petite estimation ne pourra plus être amélioré ». Avec un arc négatif, un chemin découvert PLUS TARD peut être meilleur (ex. dans le TD, a vaut 1 par l'arc direct mais −1 via b grâce à s→b = −2). Dijkstra aurait fixé a = 1 → faux.</div>
<ul><li>L'algorithme termine quand même (pas de boucle infinie) — il rend simplement des distances potentiellement fausses : c'est pire qu'un plantage car silencieux.</li></ul>
<div class="trap-note">« Pourquoi pas Dijkstra ici ? » est LA question de raisonnement type sur ce chapitre. Réponse en un mot : la fixation gloutonne devient incorrecte.</div>`},

{id:"P31", topic:"Notions & conditions d'application", type:"qcm", diff:3,
q:`TD, graphe 3 (acyclique) : tri topologique 1, 2, 4, 3, 5, 6, 7 et distances finales <code>0, 3, −1, 4, 5, 5, 8</code> (pour 1…7). Quelle affirmation est correcte ?`,
opts:[`La distance de 7 est 8 et celle de 3 est −1`,`Le tri topologique est unique pour un DAG donné`,`Il a fallu n−1 passes complètes`,`Les distances négatives prouvent un cycle négatif`],
ans:0,
exp:`<div class="why">Lecture directe du corrigé : sommet 3 → −1, sommet 7 → 8.</div>
<ul><li>Un DAG peut admettre PLUSIEURS tris topologiques valides (pas d'unicité en général).</li><li>L'intérêt du DAG est justement de faire UNE seule passe (algorithme linéaire), pas n−1.</li><li>Une distance négative vient d'arcs négatifs ; un DAG ne peut contenir AUCUN cycle, négatif ou pas.</li></ul>`},

{id:"P32", topic:"Notions & conditions d'application", type:"qcm", diff:3,
q:`Pourquoi le traitement dans l'ordre topologique rend-il l'algorithme du DAG correct en une seule passe ?`,
opts:[`Quand on traite v, tous ses prédécesseurs ont déjà leur distance définitive`,`Parce que les poids deviennent positifs`,`Parce que le tri élimine les arcs inutiles`,`Parce qu'on traite les sommets par distance croissante`],
ans:0,
exp:`<div class="why">Dans un ordre topologique, tout arc (u, v) va « de gauche à droite » : quand on arrive à v, chaque prédécesseur u a déjà sa valeur finale → le min sur les arcs entrants est définitif du premier coup.</div>
<ul><li>Option 4 décrit Dijkstra (ordre par distance), pas l'ordre topologique (ordre structurel, indépendant des poids — ce qui autorise les poids négatifs !).</li></ul>`},

{id:"P33", topic:"Notions & conditions d'application", type:"qcm", diff:2,
q:`Exercice Europ'Air (cours 7) : la compagnie dessert des villes avec des durées de vol ; on veut le trajet le plus rapide entre deux villes. Quelle modélisation propose le corrigé ?`,
opts:[`Sommets = villes, arcs = vols, valuation = durée du vol, puis un algorithme de plus court chemin`,`Sommets = vols, arêtes = villes`,`Une matrice d'incidence suivie d'un tri`,`Un arbre binaire de recherche des durées`],
ans:0,
exp:`<div class="why">Corrigé : « dessiner le graphe dont les sommets sont les villes et les arcs les dessertes, en valuant chaque arc par la durée du vol. Un algorithme de <b>plus court chemin</b> permet alors de résoudre le problème. »</div>
<div class="trap-note">Les questions de modélisation rapportent des points faciles : identifiez toujours (sommets, arcs, poids) avant de nommer l'algorithme.</div>`},

{id:"P34", topic:"Notions & conditions d'application", type:"qcm", diff:3,
q:`Europ'Air, suite : comment prendre en compte les <b>durées d'escale</b> dans chaque ville ? (deux méthodes du corrigé)`,
opts:[`Modifier le calcul du coût d'un chemin OU transformer le graphe (dédoubler les sommets) en choisissant bien départ et arrivée`,`C'est impossible avec un graphe`,`Multiplier tous les poids par 2`,`Utiliser un parcours en largeur`],
ans:0,
exp:`<div class="why">Le corrigé propose : 1) « modifier l'algorithme précédent, en incluant dans le calcul du coût les durées d'escale » ; 2) « <b>transformer le graphe</b> » (chaque ville devient arrivée/départ reliés par un arc interne valué par l'escale) — l'algorithme de PCC reste alors inchangé.</div>
<div class="trap-note">Transformer le GRAPHE plutôt que l'algorithme : réflexe élégant souvent valorisé en barème.</div>`},

{id:"P35", topic:"Cycles négatifs & cas limites", type:"vf", diff:4, trap:true,
q:`<b>Vrai ou Faux</b> — Comme l'exemple 2 de Dijkstra est un graphe non orienté, une arête de poids négatif y serait équivalente à un cycle de poids négatif (aller-retour), donc aucun plus court chemin n'existerait.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Une arête non orientée {u,v} de poids w < 0 peut être empruntée dans les deux sens : u→v→u coûte 2w < 0, et on peut répéter ce va-et-vient pour diminuer sans fin. Cela rejoint la règle du cours : circuit négatif ⇒ pas de PCC.</div>
<div class="trap-note">Raisonnement de niveau examen : combiner « non orienté = arcs dans les deux sens » avec « cycle négatif = pas de PCC ». Sur graphe non orienté, les poids doivent être positifs pour parler de PCC.</div>`},

{id:"P36", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:2,
q:`L'objectif final de Bellman-Ford est d'obtenir, pour chaque sommet v :`,
opts:[`OPT(n−1, v) = δ(v), la vraie distance depuis s`,`OPT(1, v)`,`OPT(n, n)`,`La matrice complète de tous les couples`],
ans:0,
exp:`<div class="why">Cours : « Objectif final : OPT(n−1, v) » — car tout PCC élémentaire a ≤ n−1 arcs, donc OPT(n−1, v) = δ(v).</div>
<ul><li>La matrice de tous les couples relève de Floyd-Warshall.</li></ul>`},

{id:"P37", topic:"Notions & conditions d'application", type:"qcm", diff:1,
q:`Que désigne la notation <b>δ(u, v)</b> dans le cours ?`,
opts:[`La longueur d'un plus court chemin de u à v`,`Le poids de l'arc (u, v)`,`Le degré du sommet u`,`Le nombre de chemins de u à v`],
ans:0,
exp:`<div class="why">« Notation : δ(u, v) — la longueur d'un <b>plus court chemin</b> de u à v ». Le poids d'un arc, lui, se note w(u, v).</div>
<div class="trap-note">δ vs w : deux notations à ne pas mélanger dans une copie (δ = résultat optimal, w = donnée du graphe).</div>`},

{id:"P38", topic:"Bellman-Ford : récurrence & table", type:"qcm", diff:4,
q:`Dans la version mémoire-optimisée de Bellman-Ford, pourquoi le pseudo-code du cours écrit-il <code>d' ← copie de d</code> puis met à jour <code>d'</code> (au lieu de modifier d directement) ?`,
opts:[`Pour garantir que l'étape k n'utilise QUE des valeurs de l'étape k−1, conformément à la définition de OPT(k, v)`,`Pour économiser de la mémoire`,`Parce que les tableaux sont non modifiables`,`Pour détecter les cycles négatifs`],
ans:0,
exp:`<div class="why">La récurrence définit OPT(k, ·) à partir de OPT(k−1, ·). Si on modifiait d en place, un d[u] déjà mis à jour à l'étape k pourrait « contaminer » le calcul d'un autre sommet de la même étape — on calculerait autre chose que la définition. La copie d' isole proprement les deux générations.</div>
<ul><li>Cela COÛTE un tableau de plus, ça n'en économise pas (option 2 inversée).</li></ul>
<div class="trap-note">Question de compréhension fine du pseudo-code — le genre de « pourquoi cette ligne ? » que le prof adore.</div>`},

{id:"P39", topic:"Dijkstra : déroulement", type:"fill", diff:1,
q:`${G_DJ1}<br>Quelle est la <b>longueur du chemin</b> (A, E, D) dans ce graphe pondéré ?`,
accept:["7","sept"], placeholder:"un nombre", ans:"7",
exp:`<div class="why">Longueur = somme des poids des arcs : w(A,E) + w(E,D) = 5 + 2 = <b>7</b>. (Définition du cours : Σ w(u_i, u_{i+1}).)</div>
<div class="trap-note">Dans un graphe PONDÉRÉ, « longueur » = somme des poids — plus le nombre d'arcs comme au chapitre 1. Le sens du mot change avec le contexte : pièges d'énoncé garantis.</div>`},

{id:"P40", topic:"Dijkstra : déroulement", type:"qcm", diff:4, trap:true,
q:`${G_DJ1}<br>Vérification de cohérence : dans l'exemple 1, l'ordre de fixation est A(0), E(5), D(7), B(8), C(9). Quelle propriété générale de Dijkstra cela illustre-t-il ?`,
opts:[`Les sommets sont fixés par distance croissante`,`Les sommets sont fixés dans l'ordre alphabétique`,`Les sommets sont fixés par nombre d'arcs croissant`,`L'ordre de fixation est aléatoire`],
ans:0,
exp:`<div class="why">À chaque étape Dijkstra fixe LE minimum parmi les non-fixés → la suite des valeurs fixées est croissante : 0, 5, 7, 8, 9. (Encore une conséquence des poids positifs.)</div>
<ul><li>Le chemin vers C (3 arcs) est fixé après D (2 arcs) mais c'est sa DISTANCE qui décide, pas son nombre d'arcs.</li></ul>
<div class="trap-note">Utilisez cette propriété comme autotest en examen : si vos valeurs fixées ne sont pas croissantes, votre déroulement contient une erreur.</div>`},
];
Q.forEach(q=>{q.ch=3; window.QUESTIONS.push(q);});
})();
