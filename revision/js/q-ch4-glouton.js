/* ============================================================
   Chapitre 4 — Algorithmes gloutons
   (Cours gloutons, TD 9, TD 9 glouton)
   ============================================================ */
(function(){
const N = (x,y,t)=>`<circle cx="${x}" cy="${y}" r="16" fill="rgba(108,123,255,.16)" stroke="#7c8cff" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">${t}</text>`;
const E = (x1,y1,x2,y2,lx,ly,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b96b8" stroke-width="1.5"/><text x="${lx}" y="${ly}" font-size="12.5" font-weight="bold" fill="#f0b429">${w}</text>`;

/* Graphe MST du cours : a,b,c,d,e,f,g — arêtes ad5, ab7, bc8, be7, bd9, ce5, de15, df6, ef8, eg9, fg11 */
const G_MST = `<svg viewBox="0 0 470 300" xmlns="http://www.w3.org/2000/svg">
${E(70,75,228,118,135,85,"7")}
${E(245,124,388,82,318,93,"8")}
${E(60,92,60,198,46,148,"5")}
${E(78,212,222,140,148,166,"9")}
${E(85,222,288,182,178,212,"15")}
${E(244,134,290,172,277,150,"7")}
${E(393,96,310,172,362,140,"5")}
${E(77,232,212,265,138,260,"6")}
${E(228,262,292,194,270,235,"8")}
${E(316,192,400,250,370,218,"9")}
${E(247,272,388,262,316,280,"11")}
${N(60,75,"a")}${N(238,122,"b")}${N(400,75,"c")}${N(60,215,"d")}${N(302,180,"e")}${N(230,268,"f")}${N(408,262,"g")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">Le graphe pondéré du cours : a–d(5), c–e(5), d–f(6), a–b(7), b–e(7), b–c(8), e–f(8), b–d(9), e–g(9), f–g(11), d–e(15).</p>`;

const TAB_SAC = `<table><tr><th>poids (kg)</th><td>2</td><td>2</td><td>2</td><td>3</td><td>5</td><td>5</td><td>8</td></tr>
<tr><th>valeur (€)</th><td>1</td><td>1</td><td>1</td><td>7</td><td>10</td><td>10</td><td>13</td></tr>
<tr><th>valeur/poids</th><td>0.5</td><td>0.5</td><td>0.5</td><td>2.3</td><td>2</td><td>2</td><td>1.6</td></tr></table>
<p style="font-size:.85rem;color:var(--txt3)">Le sac à dos du cours — capacité <b>10 kg</b>.</p>`;

const TAB_SAC15 = `<table><tr><th>Objet</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td></tr>
<tr><th>Poids</th><td>2</td><td>5</td><td>4</td><td>7</td><td>3</td></tr>
<tr><th>Valeur</th><td>6</td><td>9</td><td>7</td><td>12</td><td>5</td></tr></table>
<p style="font-size:.85rem;color:var(--txt3)">Sac à dos du TD 9 — capacité <b>15 kg</b>.</p>`;

const TAB_ACT = `<table><tr><th>Activité</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td><td>I</td><td>J</td><td>K</td></tr>
<tr><th>Début</th><td>1</td><td>3</td><td>0</td><td>5</td><td>3</td><td>5</td><td>6</td><td>8</td><td>8</td><td>2</td><td>12</td></tr>
<tr><th>Fin</th><td>4</td><td>5</td><td>6</td><td>7</td><td>9</td><td>9</td><td>10</td><td>11</td><td>12</td><td>14</td><td>16</td></tr></table>`;

const TAB_TSP = `<table><tr><th>Ville</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
<tr><th>A</th><td>0</td><td>4</td><td>2</td><td>7</td><td>3</td></tr>
<tr><th>B</th><td>4</td><td>0</td><td>5</td><td>1</td><td>6</td></tr>
<tr><th>C</th><td>2</td><td>5</td><td>0</td><td>4</td><td>8</td></tr>
<tr><th>D</th><td>7</td><td>1</td><td>4</td><td>0</td><td>2</td></tr>
<tr><th>E</th><td>3</td><td>6</td><td>8</td><td>2</td><td>0</td></tr></table>`;

const Q = [

{id:"L01", topic:"Principe & limites", type:"qcm", diff:1,
q:`Quelle est la stratégie d'un <b>algorithme glouton</b> ?`,
opts:[`Effectuer à chaque étape l'action qui semble la plus intéressante localement, sans regarder ce qui se passera plus tard`,`Explorer toutes les solutions possibles puis garder la meilleure`,`Découper le problème en sous-problèmes mémorisés`,`Revenir en arrière dès qu'un choix s'avère mauvais`],
ans:0,
exp:`<div class="why">Définition mot pour mot du cours : « effectuer à chaque étape l'action qui semble la plus intéressante <b>localement</b> (sans regarder ce qui va se passer plus tard) ». Le TD ajoute : étape par étape, meilleure décision locale, <b>sans revenir en arrière</b>.</div>
<ul><li>Option 2 = recherche exhaustive ; option 3 = programmation dynamique ; option 4 = backtracking — tout ce que le glouton n'est PAS.</li></ul>`},

{id:"L02", topic:"Principe & limites", type:"vf", diff:1,
q:`<b>Vrai ou Faux</b> — Un algorithme glouton peut revenir en arrière pour corriger un choix précédent.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> « Sans revenir en arrière » fait partie de la définition (TD 9). Chaque décision est définitive — c'est ce qui rend le glouton rapide… et parfois sous-optimal.</div>`},

{id:"L03", topic:"Principe & limites", type:"multi", diff:2,
q:`Parmi ces algorithmes, lesquels sont cités par le cours comme des exemples d'algorithmes <b>gloutons</b> ? (plusieurs réponses)`,
opts:["L'algorithme de Kruskal","L'algorithme de Prim","Le coloriage de graphe","L'algorithme de Bellman-Ford"],
ans:[0,1,2],
exp:`<div class="why">Le cours liste : « Algorithme glouton pour le sac à dos (non optimal) ; algorithmes de <b>Prim, Kruskal</b> pour trouver un arbre couvrant de poids minimum ; <b>coloriage de graphe</b> (non optimal a priori) ».</div>
<ul><li>Bellman-Ford relève de la <b>programmation dynamique</b> (chapitres 3 et 5), pas du glouton.</li></ul>
<div class="trap-note">Subtilité à retenir : Kruskal et Prim sont gloutons ET optimaux — être glouton n'implique pas être sous-optimal.</div>`},

{id:"L04", topic:"Principe & limites", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — Un algorithme glouton donne toujours la solution optimale.`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Contre-exemples vus en cours/TD : sac à dos glouton (18 au lieu de 20), rendu de monnaie {1,3,4} (3 pièces au lieu de 2), TSP plus proche voisin (16 au lieu de 13). Mais parfois il EST optimal : Kruskal, Prim, monnaie en euros, sélection d'activités par fin croissante.</div>
<div class="trap-note">La bonne réponse d'examen n'est jamais « le glouton est bon/mauvais » mais « ça dépend du problème — et voici un exemple de chaque ».</div>`},

{id:"L05", topic:"Principe & limites", type:"qcm", diff:3,
q:`Quelle est la <b>cause profonde</b> de l'échec du glouton sur certains problèmes ?`,
opts:[`Un choix localement meilleur peut bloquer de meilleures combinaisons futures, et le glouton ne revient jamais dessus`,`Le glouton est trop lent pour explorer les bonnes solutions`,`Le glouton ne sait pas trier les données`,`Le glouton utilise trop de mémoire`],
ans:0,
exp:`<div class="why">Le glouton optimise <b>chaque pas</b> isolément. Exemple du TP 10 : pour rendre 6 avec {1,3,4}, prendre 4 (le meilleur choix immédiat) interdit définitivement la solution 3+3. Aucun retour en arrière → le mauvais choix initial est irrécupérable.</div>
<ul><li>Le glouton est au contraire très RAPIDE et économe — c'est sa qualité ; son défaut est le manque de vision globale.</li></ul>`},

{id:"L06", topic:"Rendu de monnaie", type:"qcm", diff:1,
q:`TD 9 (pièces de 1, 2 et 5 centimes) : que valent N(0), N(1), N(2), N(3), N(4), N(5) — le nombre <b>minimum</b> de pièces pour chaque somme ?`,
opts:[`0, 1, 1, 2, 2, 1`,`0, 1, 2, 3, 4, 5`,`1, 1, 1, 2, 2, 1`,`0, 1, 1, 1, 2, 1`],
ans:0,
exp:`<div class="why">N(0)=0 (aucune pièce) ; N(1)=1 ; N(2)=1 ; N(3)=2 (2+1) ; N(4)=2 (2+2) ; N(5)=1 (une pièce de 5).</div>
<div class="trap-note">N(0) = 0 et non 1 : il ne faut AUCUNE pièce pour rendre 0. Et N(4) = 2 grâce à 2+2 (pas 1+1+2).</div>`},

{id:"L07", topic:"Rendu de monnaie", type:"qcm", diff:2,
q:`Algorithme glouton du rendu de monnaie : à chaque étape, on choisit…`,
opts:[`La plus grande pièce inférieure ou égale à la somme restante`,`La plus petite pièce disponible`,`Une pièce au hasard`,`La pièce qui minimise le nombre total final (calculé à l'avance)`],
ans:0,
exp:`<div class="why">Le choix « le plus intéressant localement » : la plus grande pièce qui tient dans ce qui reste à rendre, et on recommence sur le reste.</div>
<ul><li>Option 4 décrit un algorithme <i>optimal</i> (DP du TP 10), pas le glouton : le glouton ne calcule jamais l'avenir.</li></ul>`},

{id:"L08", topic:"Rendu de monnaie", type:"fill", diff:2,
q:`TD 9 glouton — pièces [200, 100, 50, 20, 10, 5, 2, 1]. Appliquez le glouton pour rendre <b>87 centimes</b>. Combien de pièces au total ?`,
accept:["5","cinq"], placeholder:"un nombre", ans:"5",
exp:`<div class="why">87 → <b>50</b> (reste 37) → <b>20</b> (reste 17) → <b>10</b> (reste 7) → <b>5</b> (reste 2) → <b>2</b> (reste 0). Pièces : 50+20+10+5+2 = <b>5 pièces</b>.</div>
<div class="trap-note">Méthode propre en examen : un tableau « pièce choisie / reste » ligne par ligne. Zéro erreur d'étourderie.</div>`},

{id:"L09", topic:"Rendu de monnaie", type:"qcm", diff:2,
q:`Toujours avec [200, 100, 50, 20, 10, 5, 2, 1] : quelles pièces le glouton choisit-il pour <b>1,76 €</b> (176 centimes) ?`,
opts:[`100 + 50 + 20 + 5 + 1`,`100 + 50 + 20 + 2 + 2 + 2`,`100 + 50 + 25 + 1`,`200 − 20 − 4`],
ans:0,
exp:`<div class="why">176 → 100 (76) → 50 (26) → 20 (6) → 5 (1) → 1 (0) : <b>100+50+20+5+1</b>, soit 5 pièces.</div>
<ul><li>Option 2 totalise bien 176 mais en 6 pièces, et surtout ce n'est pas la trace gloutonne (après 20, la plus grande pièce ≤ 6 est 5, pas 2).</li><li>25 n'existe pas dans le système ; « rendre en négatif » non plus.</li></ul>`},

{id:"L10", topic:"Rendu de monnaie", type:"fill", diff:3,
q:`Même système : appliquez le glouton à <b>4,93 €</b> (493 centimes). Combien de pièces ?`,
accept:["7","sept"], placeholder:"un nombre", ans:"7",
exp:`<div class="why">493 → 200 (293) → 200 (93) → 50 (43) → 20 (23) → 20 (3) → 2 (1) → 1 (0) : 200+200+50+20+20+2+1 = <b>7 pièces</b>.</div>
<div class="trap-note">Deux subtilités : on peut réutiliser la même pièce (deux 200, deux 20), et après 43 → 20 il reste 23 → encore 20 (pas 10 !). Suivez mécaniquement la règle.</div>`},

{id:"L11", topic:"Rendu de monnaie", type:"qcm", diff:2,
q:`Système <b>non canonique</b> [1, 3, 4] (TD 9 glouton / TP 10) : que donne le glouton pour rendre <b>6</b> ?`,
opts:[`4 + 1 + 1 → 3 pièces`,`3 + 3 → 2 pièces`,`4 + 2 → 2 pièces`,`6 → 1 pièce`],
ans:0,
exp:`<div class="why">Glouton : plus grande pièce ≤ 6 → <b>4</b> (reste 2) → pas de 3 ni 4 possibles → <b>1</b> (reste 1) → <b>1</b>. Résultat : 4+1+1, <b>3 pièces</b>.</div>
<ul><li>3+3 est la solution OPTIMALE (2 pièces), mais le glouton ne la trouve pas : il a « brûlé » la possibilité en prenant 4.</li><li>Il n'y a ni pièce de 2 ni pièce de 6 dans ce système.</li></ul>`},

{id:"L12", topic:"Rendu de monnaie", type:"qcm", diff:3,
q:`Avec [1, 3, 4], que conclut-on en comparant glouton et optimal pour 6, 8 et 10 ?`,
opts:[`Glouton : 6→3 pièces, 8→2, 10→4 ; optimal : 6→2 (3+3), 8→2 (4+4), 10→3 (3+3+4) — le glouton échoue pour 6 et 10 mais réussit pour 8`,`Le glouton échoue pour les trois sommes`,`Le glouton réussit pour les trois sommes`,`Le glouton ne termine pas pour 10`],
ans:0,
exp:`<div class="why">6 : glouton 4+1+1 (3) vs <b>3+3</b> (2) ✘. 8 : glouton 4+4 (2) = optimal ✔. 10 : glouton 4+4+1+1 (4) vs <b>3+3+4</b> (3) ✘.</div>
<div class="trap-note">Le glouton n'échoue pas « toujours » sur un système non canonique — il échoue pour CERTAINES sommes. D'où la question du TD : « Existe-t-il une meilleure solution ? » à vérifier cas par cas.</div>`},

{id:"L13", topic:"Rendu de monnaie", type:"qcm", diff:3,
q:`TD 9, question 1.3 — pièces [1, 7, 10], calculer N(14) avec le glouton. « Que constatez-vous ? »`,
opts:[`Glouton : 10+1+1+1+1 = 5 pièces, alors que 7+7 = 2 pièces : le glouton n'est pas optimal ici`,`Glouton : 7+7 = 2 pièces, c'est optimal`,`14 est impossible à rendre avec ces pièces`,`Le glouton donne 3 pièces`],
ans:0,
exp:`<div class="why">Glouton : 14 → 10 (reste 4) → 1+1+1+1 → <b>5 pièces</b>. Or <b>7+7 = 14</b> en 2 pièces. Constat demandé par le TD : avec ce système de pièces, le glouton ne donne pas le minimum.</div>
<div class="trap-note">Après avoir pris 10, il reste 4 : ni 10 ni 7 ne tiennent → on tombe sur les pièces de 1. Le « bon » premier choix aurait été 7 — exactement ce que le glouton ne peut pas deviner.</div>`},

{id:"L14", topic:"Rendu de monnaie", type:"qcm", diff:2,
q:`TD 9 glouton, partie D : « Pourquoi l'algorithme glouton fonctionne-t-il bien avec l'euro ? »`,
opts:[`Parce que le système de pièces de l'euro est canonique : prendre la plus grande pièce reste toujours compatible avec une solution optimale`,`Parce qu'il y a beaucoup de pièces différentes`,`Parce que les montants en euros sont toujours pairs`,`C'est un hasard vérifié expérimentalement`],
ans:0,
exp:`<div class="why">Le système euro [200, 100, 50, 20, 10, 5, 2, 1] est <b>canonique</b> : pour toute somme, la solution gloutonne est optimale (chaque pièce vaut suffisamment par rapport aux inférieures pour que le choix glouton ne soit jamais regretté). Les systèmes du TD [1,3,4] et [1,7,10] ne le sont pas.</div>`},

{id:"L15", topic:"Rendu de monnaie", type:"vf", diff:4, trap:true,
q:`<b>Vrai ou Faux</b> — Si le système de pièces contient la pièce de 1, alors le glouton trouve toujours le nombre MINIMAL de pièces (puisqu'il peut toujours terminer).`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> La pièce de 1 garantit que le glouton <b>termine</b> (toute somme est atteignable)… mais pas qu'il soit <b>optimal</b> : [1,3,4] et [1,7,10] contiennent la pièce de 1 et le glouton y échoue (6→3 pièces au lieu de 2 ; 14→5 au lieu de 2).</div>
<div class="trap-note">Piège de raisonnement : « termine toujours » ≠ « optimal ». Deux propriétés différentes que l'énoncé essaie de vous faire confondre.</div>`},

{id:"L16", topic:"Sac à dos glouton", type:"qcm", diff:1,
q:`Les <b>trois stratégies gloutonnes</b> du sac à dos vues en cours/TD sont :`,
opts:[`Poids croissant · valeur décroissante · ratio valeur/poids décroissant`,`Poids décroissant · valeur croissante · ratio croissant`,`Aléatoire · exhaustive · dynamique`,`Par ordre alphabétique · par date · par taille`],
ans:0,
exp:`<div class="why">Cours : glouton n°1 « ordre croissant de poids », n°2 « ordre décroissant de valeur », n°3 « ordre décroissant de valeur/poids » — toujours « tant que c'est possible » (tant que ça rentre).</div>`},

{id:"L17", topic:"Sac à dos glouton", type:"qcm", diff:3,
q:`${TAB_SAC}Glouton n°1 (<b>poids croissant</b>) : quels objets entrent dans le sac et quelle valeur totale ?`,
opts:[`2+2+2+3 = 9 kg → valeur 10`,`2+2+2+3+5 = 14 kg → valeur 20`,`Les deux objets de 5 kg → valeur 20`,`2+3+5 = 10 kg → valeur 18`],
ans:0,
exp:`<div class="why">On prend dans l'ordre des poids : 2 (v1), 2 (v1), 2 (v1), 3 (v7) → 9 kg, valeur 10. L'objet suivant pèse 5 → 9+5 = 14 > 10 : rien d'autre ne rentre. <b>Valeur 10</b>.</div>
<div class="trap-note">« Tant que c'est possible » : on s'arrête de prendre un objet s'il dépasse la capacité, mais on a déjà consommé 9 kg avec des objets de faible valeur — le défaut de cette stratégie.</div>`},

{id:"L18", topic:"Sac à dos glouton", type:"qcm", diff:3,
q:`${TAB_SAC}Glouton n°2 (<b>valeur décroissante</b>) : quel résultat ?`,
opts:[`8 kg (13) puis 2 kg (1) → 10 kg, valeur 14`,`8 kg (13) puis 5 kg (10) → valeur 23`,`5+5 → valeur 20`,`3 kg (7) seul → valeur 7`],
ans:0,
exp:`<div class="why">Plus grande valeur : 13 (8 kg) → reste 2 kg. Puis 10 (5 kg) ? Ne rentre pas. 7 (3 kg) ? Non plus. 1 (2 kg) ✔ → 10 kg pile, valeur <b>14</b>.</div>
<ul><li>Option 2 dépasse la capacité (8+5 = 13 kg > 10) — toujours vérifier la contrainte !</li></ul>`},

{id:"L19", topic:"Sac à dos glouton", type:"fill", diff:3,
q:`${TAB_SAC}Glouton n°3 (<b>ratio valeur/poids décroissant</b>) : quelle valeur totale obtient-on ?`,
accept:["18","dixhuit","dix-huit"], placeholder:"un nombre", ans:"18",
exp:`<div class="why">Ratios : 2.3 (3 kg, v7) > 2 (5 kg, v10) > 2 (5 kg, v10) > 1.6 (8 kg, v13) > 0.5… On prend 3 kg (7), puis 5 kg (10) → 8 kg. Le second 5 kg ne rentre plus (13 > 10), le 8 kg non plus. Puis 2 kg (1) → 10 kg pile. Total : 7+10+1 = <b>18</b>.</div>`},

{id:"L20", topic:"Sac à dos glouton", type:"qcm", diff:4, trap:true,
q:`${TAB_SAC}Les trois stratégies donnent 10, 14 et 18. Quelle est la <b>valeur optimale réelle</b>, et que faut-il en conclure ?`,
opts:[`20, avec les deux objets de 5 kg (10+10) : aucune stratégie gloutonne ne trouve l'optimum → le glouton n'est pas optimal pour le sac à dos`,`18 : le glouton n°3 est optimal`,`21, avec 13+7+1`,`14 : le glouton n°2 est optimal`],
ans:0,
exp:`<div class="why">5 kg + 5 kg = 10 kg pile → valeur 10 + 10 = <b>20</b> > 18. C'est exactement la leçon du cours : « Algorithme glouton pour le sac à dos (<b>non optimal</b>) » — même la meilleure heuristique (le ratio) rate la solution.</div>
<ul><li>13+7+1 pèserait 8+3+2 = 13 kg > 10 : invalide.</li></ul>
<div class="trap-note">Le ratio semble « intelligent » et donne pourtant 18 < 20 : l'objet de 3 kg, localement excellent (ratio 2.3), empêche de loger les deux 5 kg. Exemple à RACONTER en question ouverte.</div>`},

{id:"L21", topic:"Sac à dos glouton", type:"qcm", diff:3,
q:`${TAB_SAC15}TD 9 — stratégie <b>meilleur ratio</b> (A=3, B=1.8, C=1.75, D≈1.71, E≈1.67). Quels objets sont retenus (capacité 15 kg) ?`,
opts:[`A, B, C puis E → 14 kg, valeur 27 (D ne rentre pas)`,`A, B, C, D → 18 kg, valeur 30`,`D, B, A → 14 kg, valeur 27`,`A seul → valeur 6`],
ans:0,
exp:`<div class="why">Ordre des ratios : A(3) > B(1.8) > C(1.75) > D(12/7≈1.71) > E(5/3≈1.67). A (2 kg) → 2 ; B (5) → 7 ; C (4) → 11 ; D (7) → 18 > 15 ✘ on saute ; E (3) → 14 ✔. Total : <b>A,B,C,E = 14 kg, valeur 6+9+7+5 = 27</b>.</div>
<ul><li>Option 3 (D,B,A, valeur 27) est la trace de la stratégie « valeur décroissante » — même valeur ici, mais pas les mêmes objets ni la même logique.</li></ul>
<div class="trap-note">Quand un objet ne rentre pas, on le SAUTE et on continue avec les suivants — on n'arrête pas tout.</div>`},

{id:"L22", topic:"Sac à dos glouton", type:"qcm", diff:4, trap:true,
q:`${TAB_SAC15}Sur cet exemple du TD 9, les stratégies « plus léger », « plus grande valeur » et « ratio » donnent toutes une valeur de 27. Peut-on en conclure que le glouton est optimal pour le sac à dos ?`,
opts:[`Non : un exemple favorable ne prouve rien — le contre-exemple du cours (18 contre 20) montre que le glouton peut échouer`,`Oui : trois stratégies concordantes prouvent l'optimalité`,`Oui, car 27 est la capacité maximale`,`Non, car 27 n'est pas optimal ici`],
ans:0,
exp:`<div class="why">Ici 27 est bien l'optimum (A+B+D = 14 kg, 6+9+12 = 27, fait aussi 27 — plusieurs solutions à 27 existent et la DP le confirmerait). Mais <b>une réussite sur UN exemple ne démontre rien</b> : le sac du cours (10 kg) fournit le contre-exemple où ratio → 18 < optimum 20. C'est la réponse attendue à la partie D du TD : « Le glouton garantit-il toujours la solution optimale ? Non. »</div>
<div class="trap-note">En algorithmique : un exemple qui marche ne prouve pas un algorithme ; UN contre-exemple suffit à le réfuter. Phrase à replacer en question de raisonnement.</div>`},

{id:"L23", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:1,
q:`Un <b>arbre couvrant</b> T d'un graphe pondéré G est :`,
opts:[`Un ensemble d'arêtes de G qui forme un arbre et qui contient tous les sommets`,`Le sous-graphe des arêtes de poids minimal`,`Un chemin qui visite tous les sommets`,`L'arbre des appels récursifs de G`],
ans:0,
exp:`<div class="why">Définition du cours : « un ensemble d'arêtes de G qui forme un <b>arbre</b> et qui contient <b>tous les sommets</b>. Son poids w(T) est la somme des poids des arêtes ».</div>
<ul><li>Un chemin visitant tous les sommets ressemble au TSP — autre problème.</li></ul>`},

{id:"L24", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:1,
q:`Un arbre couvrant de <b>poids minimal</b> (MST) est :`,
opts:[`Un arbre couvrant dont le poids (somme des poids des arêtes) est le plus petit possible`,`L'arbre couvrant ayant le moins d'arêtes`,`L'arbre couvrant de plus petite hauteur`,`L'arbre contenant l'arête de poids minimal uniquement`],
ans:0,
exp:`<div class="why">« Un arbre couvrant dont le poids est le plus petit possible est appelé arbre couvrant de poids minimal. »</div>
<ul><li>Tous les arbres couvrants d'un graphe à n sommets ont le MÊME nombre d'arêtes : n−1. C'est le POIDS qui varie.</li></ul>`},

{id:"L25", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:1,
q:`L'algorithme de <b>Kruskal</b> :`,
opts:[`Trie les arêtes par poids croissant et ajoute chaque arête si elle ne crée pas de cycle`,`Part d'un sommet et ajoute l'arête sortante de poids minimal`,`Supprime les arêtes les plus lourdes jusqu'à déconnexion`,`Trie les sommets par degré croissant`],
ans:0,
exp:`<div class="why">Cours : « Trier les arêtes par poids croissant. Commencer avec un arbre T vide. Pour chaque arête a par poids croissant : si l'ajout de a ne crée pas de cycle dans T : ajouter a à T. » — Kruskal raisonne sur les <b>arêtes</b> globalement.</div>
<ul><li>Option 2 = Prim. La distinction Kruskal/Prim est une question d'examen récurrente.</li></ul>`},

{id:"L26", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:1,
q:`L'algorithme de <b>Prim</b> :`,
opts:[`Commence avec un arbre réduit à un sommet, puis ajoute à chaque étape l'arête sortante de T de poids minimum`,`Trie toutes les arêtes puis les ajoute sans condition`,`Choisit n−1 arêtes au hasard`,`Part de toutes les feuilles simultanément`],
ans:0,
exp:`<div class="why">Cours : « Commencer avec un arbre T contenant un seul sommet. Tant que T ne contient pas tous les sommets : ajouter l'arête <b>sortante de T</b> de poids minimum. » L'arbre de Prim grandit d'un seul tenant (il reste connexe).</div>`},

{id:"L27", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:2,
q:`Quelle est LA différence entre Kruskal et Prim (cours) ?`,
opts:[`Le choix de l'arête à ajouter à chaque itération : Kruskal prend la plus petite qui ne crée pas de cycle, Prim la plus petite qui conserve la connexité (sortante de T)`,`Kruskal est optimal, Prim ne l'est pas`,`Prim trie les arêtes, Kruskal non`,`Kruskal ne marche que sur les graphes orientés`],
ans:0,
exp:`<div class="why">Diapo du cours : « Ils diffèrent juste par le choix de l'arête à ajouter à chaque itération : <b>Kruskal</b> : la plus petite arête qui ne crée pas de cycle ; <b>Prim</b> : la plus petite arête qui conserve la connexité ».</div>
<ul><li>Les deux sont optimaux (théorèmes + preuves du cours) — option 2 fausse.</li><li>Conséquence visuelle : pendant l'exécution, Kruskal peut avoir une « forêt » de morceaux ; Prim a toujours UN seul arbre.</li></ul>`},

{id:"L28", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:3,
q:`${G_MST}Kruskal sur ce graphe : quelles sont les <b>deux premières arêtes</b> ajoutées ?`,
opts:[`a–d (5) et c–e (5)`,`a–d (5) et d–f (6)`,`a–b (7) et b–e (7)`,`d–e (15) et f–g (11)`],
ans:0,
exp:`<div class="why">Arêtes triées : <b>5 (a–d), 5 (c–e)</b>, 6 (d–f), 7 (a–b), 7 (b–e), 8, 8, 9, 9, 11, 15. Les deux arêtes de poids 5 sont ajoutées en premier (aucun cycle possible avec 2 arêtes disjointes). C'est la trace du cours.</div>
<div class="trap-note">Notez que Kruskal commence par DEUX morceaux séparés (a–d et c–e) : pas besoin de connexité en cours de route, contrairement à Prim.</div>`},

{id:"L29", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:3,
q:`${G_MST}Kruskal a déjà ajouté a–d(5), c–e(5), d–f(6), a–b(7), b–e(7). L'arête suivante dans l'ordre est <b>b–c (8)</b>. Que fait l'algorithme ?`,
opts:[`Il la rejette : elle créerait un cycle (b–e et e–c sont déjà dans T)`,`Il l'ajoute : 8 est le poids suivant`,`Il s'arrête : l'arbre est déjà couvrant`,`Il la remplace par d–e (15)`],
ans:0,
exp:`<div class="why">b et c sont déjà reliés dans T via b–e–c → ajouter b–c fermerait un <b>cycle</b> → rejet. (Même sort pour e–f(8) : cycle e–b–a–d–f, et b–d(9) : cycle b–a–d.) La prochaine acceptée sera e–g(9), qui complète le MST.</div>
<div class="trap-note">Le test n'est pas « b et c sont-ils voisins ? » mais « sont-ils déjà CONNECTÉS dans T (même composante) ? ». Suivez les composantes au brouillon.</div>`},

{id:"L30", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"fill", diff:3,
q:`${G_MST}Quel est le <b>poids total</b> de l'arbre couvrant minimal de ce graphe ?`,
accept:["39"], placeholder:"un nombre", ans:"39",
exp:`<div class="why">MST = {a–d(5), c–e(5), d–f(6), a–b(7), b–e(7), e–g(9)} → 5+5+6+7+7+9 = <b>39</b>. C'est l'arbre rouge final du cours (Kruskal et Prim y aboutissent tous les deux).</div>
<ul><li>Vérification : 7 sommets → 6 arêtes dans tout arbre couvrant ✔.</li></ul>`},

{id:"L31", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:3,
q:`${G_MST}<b>Prim</b> en partant du sommet <b>a</b> : quelles sont les deux premières arêtes ajoutées ?`,
opts:[`a–d (5) puis d–f (6)`,`a–d (5) puis c–e (5)`,`a–b (7) puis b–e (7)`,`a–d (5) puis a–b (7)`],
ans:0,
exp:`<div class="why">Depuis {a} : arêtes sortantes a–d(5), a–b(7) → on prend <b>a–d(5)</b>. Depuis {a,d} : sortantes a–b(7), d–b(9), d–e(15), d–f(6) → on prend <b>d–f(6)</b>.</div>
<ul><li>c–e(5) est l'arête la moins chère du graphe mais elle ne SORT pas de l'arbre courant {a,d} → Prim ne peut pas la prendre maintenant (différence clé avec Kruskal !).</li></ul>`},

{id:"L32", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:4,
q:`${G_MST}Prim depuis a, suite complète. Quel est l'ordre d'ajout des 6 arêtes (trace du cours) ?`,
opts:[`a–d, d–f, a–b, b–e, c–e, e–g`,`a–d, c–e, d–f, a–b, b–e, e–g`,`a–d, d–f, f–e, e–c, e–g, a–b`,`a–b, a–d, d–f, b–e, c–e, e–g`],
ans:0,
exp:`<div class="why">{a} →a–d(5)→ {a,d} →d–f(6)→ {a,d,f} → sortantes : a–b(7), b–d(9), d–e(15), f–e(8), f–g(11) → <b>a–b(7)</b> → puis <b>b–e(7)</b> → puis <b>c–e(5)</b> (devenue sortante !) → puis <b>e–g(9)</b>. Même MST que Kruskal (poids 39), ordre différent.</div>
<ul><li>Option 2 est l'ordre de KRUSKAL : c–e(5) en 2ᵉ est impossible pour Prim (pas sortante de {a,d}).</li></ul>
<div class="trap-note">Question piège classique : « donnez l'ordre d'ajout pour Prim ET Kruskal » — même arbre final, ordres différents. Savoir produire les deux traces.</div>`},

{id:"L33", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"fill", diff:2,
q:`${G_MST}Ce graphe possède 7 sommets. Combien d'arêtes contient son arbre couvrant minimal ?`,
accept:["6","six"], placeholder:"un nombre", ans:"6",
exp:`<div class="why">Tout arbre couvrant d'un graphe à n sommets contient exactement <b>n − 1 = 6</b> arêtes (théorème du chapitre arbre, rappelé dans le cours glouton : « T est connexe et a n−1 arêtes »).</div>
<div class="trap-note">Critère d'arrêt pratique pour Kruskal : dès que n−1 arêtes sont acceptées, c'est fini — inutile d'examiner le reste.</div>`},

{id:"L34", topic:"Arbre couvrant minimal : Kruskal & Prim", type:"qcm", diff:4,
q:`Preuve de l'optimalité de Kruskal (cours) : on compare T (Kruskal) et T* (un MST), on prend une arête e* ∈ T* ∖ T, et on construit T₂ = T ∖ {e} ∪ {e*}. Quel est l'argument central ?`,
opts:[`w(e) < w(e*), sinon Kruskal aurait ajouté e* ; donc w(T) ≤ w(T₂) ≤ … ≤ w(T*), et T est minimal`,`T et T* ont des nombres d'arêtes différents`,`e* crée un cycle dans T*, ce qui est absurde`,`On montre que T* n'est pas couvrant`],
ans:0,
exp:`<div class="why">Schéma de la preuve du cours : le chemin C dans T reliant les extrémités de e* contient une arête e ∉ T* ; <b>w(e) < w(e*)</b> (« sinon Kruskal aurait ajouté e* à T ») ; l'échange donne un arbre couvrant T₂ avec w(T) ≤ w(T₂), et en répétant : w(T) ≤ w(T₂) ≤ w(T₃) ≤ … ≤ w(T*) → w(T) = w(T*).</div>
<div class="trap-note">« Preuve par échange d'arêtes » : l'argument type pour prouver qu'un glouton est optimal. Question d'intuition de preuve probable en partie « cours » de l'examen.</div>`},

{id:"L35", topic:"Sélection d'activités", type:"qcm", diff:2,
q:`Sélection d'activités (TD 9 glouton) : quelle est la stratégie gloutonne prescrite ?`,
opts:[`Trier par heure de FIN croissante ; choisir l'activité qui finit le plus tôt ; éliminer les incompatibles ; recommencer`,`Trier par heure de début croissante et prendre dans l'ordre`,`Trier par durée croissante`,`Choisir d'abord l'activité la plus longue`],
ans:0,
exp:`<div class="why">Énoncé du TD : « 1. Trier les activités par <b>heure de fin croissante</b>. 2. Choisir l'activité qui finit le plus tôt ; éliminer les activités incompatibles ; recommencer. » Finir tôt libère le créneau le plus vite possible pour la suite.</div>`},

{id:"L36", topic:"Sélection d'activités", type:"qcm", diff:3,
q:`${TAB_ACT}Appliquez la stratégie gloutonne (fin croissante). Quel ensemble d'activités est retenu ?`,
opts:[`{A, D, H, K}`,`{A, B, D, H, K}`,`{C, G, K}`,`{A, D, G, K}`],
ans:0,
exp:`<div class="why">Tri par fin : A(4), B(5), C(6), D(7), E(9), F(9), G(10), H(11), I(12), J(14), K(16).<br>
<b>A</b> [1,4] ✔ → B(3<4)✘, C(0<4)✘ → <b>D</b> [5,7] ✔ (5≥4) → E,F(3,5<7)✘, G(6<7)✘ → <b>H</b> [8,11] ✔ (8≥7) → I(8<11)✘, J(2<11)✘ → <b>K</b> [12,16] ✔ (12≥11). Résultat : <b>{A, D, H, K}</b>.</div>
<ul><li>B chevauche A (3 < 4) : impossible de les garder tous les deux.</li><li>G commence à 6 alors que D finit à 7 → incompatible (6 < 7) : {A,D,G,K} est invalide.</li></ul>`},

{id:"L37", topic:"Sélection d'activités", type:"fill", diff:2,
q:`${TAB_ACT}Combien d'activités ont été sélectionnées par la méthode gloutonne ?`,
accept:["4","quatre"], placeholder:"un nombre", ans:"4",
exp:`<div class="why"><b>4</b> activités : A, D, H, K — réponse de la partie B du TD.</div>`},

{id:"L38", topic:"Sélection d'activités", type:"qcm", diff:4, trap:true,
q:`Pourquoi trier par heure de <b>fin</b> plutôt que par heure de <b>début</b> ?`,
opts:[`Une activité qui commence tôt peut être très longue et bloquer tout le reste ; finir tôt maximise le temps restant pour les activités suivantes`,`Parce que le tri par fin est plus rapide à calculer`,`Les deux tris donnent toujours le même résultat`,`Parce que les heures de début ne sont pas connues`],
ans:0,
exp:`<div class="why">Regardez C [0, 6[ ou J [2, 14[ dans le TD : elles commencent tôt mais occupent énormément de temps. Un tri par début choisirait C en premier… et éliminerait A et B d'un coup. En choisissant celle qui <b>finit</b> le plus tôt (A, fin 4), on libère la ressource au plus vite — c'est ce choix local qui se révèle optimal pour ce problème.</div>
<div class="trap-note">Réponse attendue à la partie D du TD (« Pourquoi cette stratégie est-elle efficace ? »). La sélection d'activités est l'exemple-vedette d'un glouton OPTIMAL — à opposer au sac à dos où le glouton échoue.</div>`},

{id:"L39", topic:"Sélection d'activités", type:"qcm", diff:2,
q:`${TAB_ACT}Dans le TD, deux activités sont « compatibles » si :`,
opts:[`Elles ne se chevauchent pas (l'une commence après — ou quand — l'autre finit)`,`Elles ont la même durée`,`Elles commencent le même jour`,`Leurs heures de fin diffèrent`],
ans:0,
exp:`<div class="why">Énoncé du TD : « Deux activités sont compatibles si elles ne se <b>chevauchent</b> pas. » Concrètement, après avoir retenu une activité finissant à t, la suivante doit commencer à un instant ≥ t (ex. D [5,7] compatible avec A [1,4] car 5 ≥ 4).</div>`},

{id:"L40", topic:"Voyageur de commerce (plus proche voisin)", type:"qcm", diff:1,
q:`TSP simplifié (TD 9) — la méthode gloutonne du <b>plus proche voisin</b> consiste à :`,
opts:[`Partir d'une ville et, à chaque étape, aller vers la ville NON VISITÉE la plus proche, puis revenir au départ`,`Visiter les villes par ordre alphabétique`,`Essayer tous les ordres possibles et garder le meilleur`,`Aller toujours vers la ville la plus éloignée`],
ans:0,
exp:`<div class="why">Énoncé du TD : « À chaque étape : choisir la ville non visitée la plus proche », puis « revenir à la ville de départ ». C'est l'heuristique gloutonne du TSP.</div>
<ul><li>Essayer tous les ordres = recherche exhaustive : optimale mais explosive — exactement ce que le glouton évite.</li></ul>`},

{id:"L41", topic:"Voyageur de commerce (plus proche voisin)", type:"qcm", diff:3,
q:`${TAB_TSP}Plus proche voisin en partant de <b>A</b> : quel est l'ordre des villes visitées ?`,
opts:[`A → C → D → B → E → A`,`A → C → B → D → E → A`,`A → E → D → B → C → A`,`A → B → D → E → C → A`],
ans:0,
exp:`<div class="why">Depuis A : min(4, 2, 7, 3) = <b>C (2)</b>. Depuis C (A exclue) : min(5, 4, 8) = <b>D (4)</b>. Depuis D : min(1, 2) = <b>B (1)</b>. Reste <b>E (6)</b>. Retour E→A (3). Ordre : <b>A, C, D, B, E, A</b>.</div>
<div class="trap-note">Rayez les villes visitées au fur et à mesure dans la matrice — l'erreur classique est de « revenir » vers une ville déjà visitée parce qu'elle est proche.</div>`},

{id:"L42", topic:"Voyageur de commerce (plus proche voisin)", type:"fill", diff:3,
q:`${TAB_TSP}Quelle est la <b>distance totale</b> du trajet glouton A → C → D → B → E → A ?`,
accept:["16","seize"], placeholder:"un nombre", ans:"16",
exp:`<div class="why">2 (A–C) + 4 (C–D) + 1 (D–B) + 6 (B–E) + 3 (E–A) = <b>16</b>.</div>
<div class="trap-note">N'oubliez JAMAIS le retour au départ (E→A = 3) : c'est un tour complet, pas un chemin. Oubli = −1 point garanti.</div>`},

{id:"L43", topic:"Voyageur de commerce (plus proche voisin)", type:"qcm", diff:4, trap:true,
q:`${TAB_TSP}Le glouton donne 16. Or le tour A → C → B → D → E → A coûte 2+5+1+2+3 = <b>13</b>. Conclusion (partie B du TD : « Cette méthode garantit-elle le trajet minimal ? ») :`,
opts:[`Non : le plus proche voisin ne garantit pas le trajet minimal — il est rapide mais approché`,`Oui, 16 est forcément minimal puisque chaque étape était minimale`,`Le tour à 13 est invalide`,`Les deux tours sont équivalents`],
ans:0,
exp:`<div class="why">Le tour à 13 visite bien chaque ville une fois et revient en A : il est valide et <b>meilleur</b>. Le glouton a été piégé dès le 2ᵉ pas : depuis C, aller en D (4) semblait meilleur qu'en B (5), mais ce choix force ensuite le coûteux B–E (6).</div>
<ul><li>« Chaque étape minimale » n'implique pas « total minimal » : LA leçon de tout le chapitre.</li></ul>
<div class="trap-note">Avantages du glouton (TD) : simple et rapide. Inconvénient : aucune garantie d'optimalité. Sachez citer ce contre-exemple chiffré 16 vs 13.</div>`},

{id:"L44", topic:"Principe & limites", type:"match", diff:3,
q:`Associez chaque problème du cours/TD au comportement du glouton.`,
left:["Rendu de monnaie en euros","Rendu de monnaie {1,3,4}","Arbre couvrant minimal (Kruskal/Prim)","Sac à dos","Sélection d'activités (tri par fin)"],
right:["Glouton optimal (théorème prouvé en cours)","Glouton optimal (système canonique)","Glouton NON optimal (ex : 18 au lieu de 20)","Glouton NON optimal (ex : 3 pièces au lieu de 2)","Glouton optimal (stratégie du TD)"],
ans:[1,3,0,2,4],
exp:`<div class="why">Euros → canonique, optimal. {1,3,4} → 6 = 4+1+1 au lieu de 3+3 : non optimal. Kruskal/Prim → optimaux (preuve par échange d'arêtes). Sac à dos → non optimal (18 < 20). Activités (fin croissante) → optimal.</div>
<div class="trap-note">Cette carte mentale « où le glouton marche / où il échoue » est LE résumé du chapitre. Refaites ce matching la veille de l'examen.</div>`},
];
Q.forEach(q=>{q.ch=4; window.QUESTIONS.push(q);});
})();
