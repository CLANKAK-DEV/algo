/* ============================================================
   AlgoMaster — données de base : chapitres, fiches, flashcards
   Contenu issu exclusivement des supports du cours :
   Cours 6 (graphes), Cours 7 (arbres), TD 6, TD 7,
   arbres-revisions, TP ABR en C, PlusCourtChemin (Dijkstra /
   Bellman-Ford + TD corrigé), Algorithmes gloutons (+ TD 9),
   Programmation dynamique (+ TP 10).
   ============================================================ */
window.QUESTIONS = [];

window.CHAPTERS = [
{
  id:1, icon:"🕸️", title:"Théorie des graphes",
  sources:"Cours 6 · TD 6",
  desc:"Graphes orientés / non orientés, degrés, chemins, connexité, matrices d'adjacence et d'incidence, forêts et arbres.",
  topics:["Définitions de base","Degrés & chemins","Connexité & composantes","Représentations matricielles","Forêts & arbres (théorème)"],
  fiche:`
<h3>1. Définitions fondamentales</h3>
<ul>
<li><b>Graphe orienté</b> G = (S, A) : S ensemble fini de <b>sommets</b>, A relation binaire sur S (les <b>arcs</b>). Une <b>boucle</b> est un arc (u,u) qui relie un sommet à lui-même.</li>
<li><b>Graphe non orienté</b> : chaque <b>arête</b> est formée de deux sommets <u>distincts</u> — <b>les boucles sont interdites</b>.</li>
<li><b>Sous-graphe</b> G' = (S', A') de G : S' ⊆ S et A' ⊆ A.</li>
</ul>
<h3>2. Degrés</h3>
<div class="formule">Orienté : degré = degré sortant (arcs qui partent) + degré entrant (arcs qui arrivent).<br>
Non orienté : degré = nombre d'arêtes incidentes. Degré 0 ⇒ sommet <b>isolé</b>.</div>
<h3>3. Chemins, circuits, cycles</h3>
<ul>
<li><b>Chemin de longueur k</b> : séquence (u₀, u₁, …, u_k) avec (u_{i-1}, u_i) ∈ A. La longueur = nombre d'arcs.</li>
<li><b>Chemin élémentaire</b> : tous les sommets sont distincts.</li>
<li><b>Circuit</b> (orienté) : chemin avec u₀ = u_k et au moins un arc. Une boucle = circuit de longueur 1.</li>
<li><b>Cycle</b> (non orienté) : chaîne (u₀,…,u_k) avec k ≥ 3 et u₀ = u_k. Graphe sans cycle = <b>acyclique</b>.</li>
</ul>
<h3>4. Connexité</h3>
<ul>
<li>Non orienté <b>connexe</b> : chaque paire de sommets est reliée par une chaîne. Les <b>composantes connexes</b> = classes d'équivalence de « est accessible à partir de ».</li>
<li>Orienté <b>fortement connexe</b> : chaque sommet accessible depuis n'importe quel autre. <b>CFC</b> = classes de « accessibles l'un à partir de l'autre ».</li>
<li>Exemple du cours : graphe orienté d'arcs {(1,2),(2,2),(2,4),(2,5),(4,1),(4,5),(5,4),(6,3)} → CFC = <b>{1,2,4,5}, {3}, {6}</b>.</li>
</ul>
<h3>5. Représentations d'un graphe</h3>
<table>
<tr><th>Représentation</th><th>Principe</th></tr>
<tr><td>Liste de successeurs</td><td>pour chaque sommet, la liste de ses successeurs (ou prédécesseurs)</td></tr>
<tr><td>Matrice d'adjacence</td><td>n×n ; M[i][j] = 1 si arc/arête de i vers j</td></tr>
<tr><td>Matrice d'incidence</td><td>n lignes (sommets) × m colonnes (arcs) ; orienté : −1 origine, +1 arrivée ; non orienté : +1 aux deux extrémités, 0 ailleurs</td></tr>
</table>
<div class="alerte">⚠️ Adjacence : sommets × sommets (n×n). Incidence : sommets × arcs (n×m). Confusion = piège classique d'examen.</div>
<h3>6. Forêts et arbres</h3>
<ul>
<li>Non orienté <b>acyclique</b> = <b>forêt</b>. Acyclique <b>et connexe</b> = <b>arbre</b>.</li>
<li>Tout arbre est une forêt (à une seule composante) ; l'inverse est faux.</li>
</ul>
<div class="formule"><b>Théorème (équivalences)</b> — G non orienté. Sont équivalents :<br>
1. G est un arbre · 2. deux sommets quelconques reliés par un <u>unique</u> chemin élémentaire · 3. connexe mais toute arête ôtée le déconnecte · 4. connexe et |A| = |S| − 1 · 5. acyclique et |A| = |S| − 1 · 6. acyclique mais toute arête ajoutée crée un cycle.</div>`,
  flash:[
    {q:"Boucle autorisée dans un graphe non orienté ?", a:"NON — les boucles sont interdites (arête = 2 sommets distincts). En orienté : oui."},
    {q:"Degré d'un sommet (orienté) ?", a:"degré sortant + degré entrant"},
    {q:"Dimensions de la matrice d'incidence ?", a:"n lignes (sommets) × m colonnes (arcs). −1 = part, +1 = arrive ; non orienté : +1/+1."},
    {q:"Forêt vs arbre ?", a:"Forêt = acyclique. Arbre = acyclique ET connexe."},
    {q:"Un arbre à n sommets a combien d'arêtes ?", a:"Exactement n − 1."},
    {q:"Chemin élémentaire ?", a:"Chemin dont tous les sommets sont distincts."},
    {q:"Cycle en non orienté : longueur minimale ?", a:"k ≥ 3 (et u₀ = u_k)."},
    {q:"CFC du graphe {(1,2),(2,2),(2,4),(2,5),(4,1),(4,5),(5,4),(6,3)} ?", a:"{1,2,4,5}, {3}, {6}"},
  ]
},
{
  id:2, icon:"🌳", title:"Arbres binaires & ABR",
  sources:"Cours 7 · TD 7 · Révisions · TP ABR en C",
  desc:"Vocabulaire des arbres, parcours (préfixe, infixe, postfixe, largeur), arbres binaires de recherche : recherche, insertion, suppression — et le code C du TP.",
  topics:["Vocabulaire & propriétés","Parcours d'arbres","ABR : définition & recherche","ABR : insertion & suppression","Code C du TP (lecture & erreurs)"],
  fiche:`
<h3>1. Vocabulaire (cours 7)</h3>
<ul>
<li><b>Racine</b> : seul nœud sans père. <b>Feuille</b> : nœud sans fils. <b>Nœud interne</b> : non feuille.</li>
<li><b>Degré d'un nœud</b> : nombre de fils. <b>Degré de l'arbre (arité)</b> : plus grand degré → arbre n-aire.</li>
<li><b>Taille</b> : nombre total de nœuds.</li>
<li><b>Profondeur d'un nœud</b> : longueur du chemin racine→nœud (<b>profondeur(racine)=0</b>). <b>Hauteur de l'arbre</b> : profondeur maximale.</li>
<li><b>Ancêtres</b> de a : nœuds sur le chemin racine→a. <b>Descendants</b> de a : nœuds du sous-arbre de racine a.</li>
</ul>
<div class="alerte">⚠️ Conflit de convention à connaître : le cours définit hauteur via la profondeur (racine = 0, on compte les <b>arêtes</b>), mais la fonction <code>hauteur()</code> du TP renvoie <code>1 + max(...)</code> avec <code>hauteur(NULL)=0</code> → elle compte les <b>nœuds</b> du plus long chemin. Pour l'arbre du TP, le code affiche 3, la convention « cours » donne 2.</div>
<h3>2. Arbre binaire</h3>
<ul>
<li>Chaque nœud a <b>au plus deux fils</b> (gauche / droit). Définition récursive : A = () vide, ou A = ⟨r ; A₁ ; A₂⟩.</li>
<li>Représentation chaînée : champs <code>val</code>, <code>fg</code>, <code>fd</code> ; arbre vide = <code>NULL</code>.</li>
</ul>
<h3>3. Les 4 parcours</h3>
<table>
<tr><th>Parcours</th><th>Ordre</th><th>Usage cité en cours</th></tr>
<tr><td><b>Préfixe (RGD)</b></td><td>Racine, Gauche, Droit</td><td>—</td></tr>
<tr><td><b>Infixe (GRD)</b></td><td>Gauche, Racine, Droit</td><td>tri : sur un ABR donne l'ordre croissant</td></tr>
<tr><td><b>Postfixe (GDR)</b></td><td>Gauche, Droit, Racine</td><td>notation postfixée d'une expression</td></tr>
<tr><td><b>Largeur</b></td><td>niveau par niveau, gauche→droite (avec une <b>file</b>)</td><td>—</td></tr>
</table>
<div class="formule">Exemple du cours 7 : préfixe A,B,D,E,H,I,C,F,G — infixe D,B,H,E,I,A,F,C,G — largeur A,B,C,D,E,F,G,H,I.</div>
<h3>4. ABR (arbre binaire de recherche)</h3>
<ul>
<li>Clés du sous-arbre <b>gauche ≤</b> clé du nœud <b>≤</b> clés du sous-arbre <b>droit</b>, et les deux sous-arbres sont eux-mêmes des ABR.</li>
<li><b>Recherche</b> : comparer à la racine, descendre à gauche (plus petit) ou à droite (plus grand).</li>
<li><b>Insertion</b> : « ajout en feuille » — on descend comme une recherche, le nouvel élément devient une feuille.</li>
<li><b>Suppression</b> — 3 cas :<br>① feuille → suppression directe ;<br>② un seul fils → remplacer par ce fils ;<br>③ deux fils → remplacer par le <b>successeur</b> (min du sous-arbre droit) ou le <b>prédécesseur</b> (max du sous-arbre gauche), puis supprimer ce nœud-là.</li>
</ul>
<h3>5. Fonctions du TP (C) à savoir relire</h3>
<pre>int taille(Arbre* a){ if(!a) return 0; return 1 + taille(a->gauche) + taille(a->droit); }
int nb_feuilles(Arbre* a){ if(!a) return 0;
  if(!a->gauche && !a->droit) return 1;
  return nb_feuilles(a->gauche) + nb_feuilles(a->droit); }
int est_ABR(Arbre* a,int min,int max){ if(!a) return 1;
  if(a->noeud <= min || a->noeud >= max) return 0;
  return est_ABR(a->gauche,min,a->noeud) && est_ABR(a->droit,a->noeud,max); }
// appel : est_ABR(a, INT_MIN, INT_MAX)</pre>
<ul>
<li>Arbre du TP : 4(2(1,3), 6(—,7)) puis <code>insertion_ABR(a,5)</code> → 5 devient fils gauche de 6.</li>
<li>Parcours en largeur du TP : <b>file</b> tableau + indices <code>debut</code>/<code>fin</code>.</li>
<li>Suppression : <code>min_value_node</code> descend tout à gauche du sous-arbre droit (successeur).</li>
</ul>`,
  flash:[
    {q:"Parcours infixe d'un ABR donne… ?", a:"Les clés en ordre croissant (c'est le tri du cours)."},
    {q:"Les 3 cas de suppression dans un ABR ?", a:"① feuille : retirer ; ② 1 fils : remplacer par le fils ; ③ 2 fils : remplacer par successeur (min du sous-arbre droit) ou prédécesseur (max du gauche)."},
    {q:"Successeur d'un nœud à 2 fils ?", a:"Le minimum du sous-arbre droit (on descend tout à gauche)."},
    {q:"Parcours en largeur : structure utilisée ?", a:"Une FILE (FIFO) — dans le TP : tableau + indices debut/fin."},
    {q:"Profondeur de la racine ?", a:"0 (définition du cours 7)."},
    {q:"Préfixe = ? Infixe = ? Postfixe = ?", a:"RGD / GRD / GDR (position de la Racine)."},
    {q:"Insertion ABR : où atterrit le nouvel élément ?", a:"Toujours en feuille (« ajout en feuille »)."},
    {q:"taille(NULL) et hauteur(NULL) dans le TP ?", a:"0 et 0 (cas de base des récursions)."},
    {q:"Que renvoie recherche_ABR si x < racine ?", a:"recherche_ABR(arbre->gauche, x) — on ne va jamais à droite."},
  ]
},
{
  id:3, icon:"🛣️", title:"Plus courts chemins",
  sources:"PlusCourtChemin.pdf (Dijkstra, Bellman-Ford) + TD corrigé",
  desc:"Dijkstra (poids positifs), Bellman-Ford (poids quelconques, programmation dynamique), cycles négatifs, graphes acycliques + tri topologique.",
  topics:["Notions & conditions d'application","Dijkstra : déroulement","Bellman-Ford : récurrence & table","Cycles négatifs & cas limites","Complexités"],
  fiche:`
<h3>1. Cadre</h3>
<ul>
<li>G = (S, A, w) pondéré. Longueur d'un chemin (u₁,…,u_k) = Σ w(u_i, u_{i+1}). δ(u,v) = longueur d'un plus court chemin (PCC).</li>
<li><b>Chemin élémentaire</b> : chaque sommet au plus une fois → au plus n sommets, donc <b>au plus n−1 arcs</b>.</li>
<li>S'il n'y a <b>aucun cycle de longueur négative</b>, il existe un PCC élémentaire entre s et t.</li>
<li>Circuit de longueur négative ⇒ <b>pas de plus court chemin</b> (on peut boucler indéfiniment).</li>
</ul>
<h3>2. Quel algorithme pour quel cas ?</h3>
<table>
<tr><th>Cas</th><th>Algorithme</th><th>Complexité</th></tr>
<tr><td>Poids positifs, source unique</td><td><b>Dijkstra</b></td><td>— (vu sur exemples)</td></tr>
<tr><td>Poids quelconques, source unique</td><td><b>Bellman-Ford</b></td><td><b>O(m × n)</b> (aussi noté O(np))</td></tr>
<tr><td>Tous les PCC</td><td><b>Floyd-Warshall</b> (cité)</td><td>—</td></tr>
<tr><td>Graphe acyclique (DAG)</td><td>algorithme <b>linéaire</b> via <b>tri topologique</b></td><td>linéaire</td></tr>
</table>
<div class="alerte">⚠️ Bellman-Ford et Floyd-Warshall utilisent le principe de la <b>programmation dynamique</b>.</div>
<h3>3. Dijkstra — méthode de la table (cours)</h3>
<ul>
<li>On part du sommet source (poids 0, les autres ∞). À chaque étape : se placer sur le sommet <b>non fixé de plus petit poids</b>, examiner ses arêtes sortantes, mettre à jour « distance + sommet d'où l'on vient » (ex. 8<sub>E</sub>).</li>
<li>Un sommet fixé ne change plus. Les flèches retenues forment un <b>arbre</b> (arborescence des PCC).</li>
</ul>
<div class="formule">Exemple 1 du cours (source A) : A=0, B=8 (via E), C=9 (via B), D=7 (via E), E=5 (via A).<br>
Exemple 2 (source E) : A=2<sub>B</sub>, B=1<sub>E</sub>, C=4<sub>B</sub>, D=5<sub>C</sub>, S=6<sub>D</sub>.</div>
<h3>4. Bellman-Ford — récurrence DP</h3>
<div class="formule">OPT(i, v) = longueur min d'un chemin de s à v avec <b>au plus i arcs</b>.<br>
OPT(0, s) = 0 ; OPT(0, v) = +∞ si v ≠ s ;<br>
OPT(i, v) = MIN( OPT(i−1, v), MIN<sub>u∈Adj⁻¹(v)</sub>( OPT(i−1, u) + w(u,v) ) )</div>
<ul>
<li>Objectif : OPT(n−1, v) = δ(v). On remplit la table colonne par colonne (i = 0 … n−1).</li>
<li>L'ordre de parcours des arcs n'a pas d'importance.</li>
<li><b>Détection de cycle négatif</b> (TD) : si rien ne change entre la ligne n−1 et la ligne n → aucun cycle de poids négatif.</li>
<li>Optimisation mémoire : il suffit de garder d[…][k−1] pour calculer d[…][k] → une seule copie d'.</li>
</ul>
<h3>5. Résultats du TD corrigé (à refaire !)</h3>
<ul>
<li>Graphe 1 (poids positifs, Dijkstra) : distances finales s=0, a=5, b=3, c=4, d=7, e=6, f=8, g=9, h=10 ; pères : a←b, b←s, c←s, d←c, e←a, f←e, g←e, h←f.</li>
<li>Graphe 2 (poids quelconques, Bellman-Ford) : s=0, a=−1, b=−2, c=−4, d=2, e=1 ; pères a←b, b←s, c←e, d←b, e←d ; pas de changement entre n−1 et n ⇒ pas de cycle négatif.</li>
<li>Graphe 3 (acyclique) : tri topologique 1,2,4,3,5,6,7 ; distances 0,3,−1,4,5,5,8.</li>
</ul>`,
  flash:[
    {q:"Dijkstra fonctionne si… ?", a:"Tous les poids sont positifs (source unique)."},
    {q:"Poids négatifs sans cycle négatif → quel algo ?", a:"Bellman-Ford (source unique) ou Floyd-Warshall (tous les couples)."},
    {q:"Complexité de Bellman-Ford ?", a:"O(m × n) — chaque étape i parcourt tous les arcs, n−1 étapes."},
    {q:"OPT(i, v) de Bellman-Ford = ?", a:"Longueur minimale d'un chemin de s à v utilisant AU PLUS i arcs."},
    {q:"Pourquoi n−1 itérations suffisent ?", a:"Un chemin élémentaire a au plus n sommets donc au plus n−1 arcs."},
    {q:"Cycle de longueur négative ⇒ ?", a:"Pas de plus court chemin (et Bellman-Ford le détecte : la table change encore à l'étape n)."},
    {q:"Graphe acyclique : comment accélérer ?", a:"Tri topologique puis traitement linéaire des sommets."},
    {q:"Que forment les flèches retenues par Dijkstra ?", a:"Un arbre (arborescence des plus courts chemins), sans cycle."},
  ]
},
{
  id:4, icon:"🪙", title:"Algorithmes gloutons",
  sources:"Cours gloutons · TD 9 · TD 9 glouton",
  desc:"Stratégie gloutonne, rendu de monnaie, sac à dos (3 stratégies), arbre couvrant minimal (Kruskal, Prim), sélection d'activités, voyageur de commerce.",
  topics:["Principe & limites","Rendu de monnaie","Sac à dos glouton","Arbre couvrant minimal : Kruskal & Prim","Sélection d'activités","Voyageur de commerce (plus proche voisin)"],
  fiche:`
<h3>1. Principe</h3>
<div class="formule">Un algorithme <b>glouton</b> construit une solution étape par étape, en faisant à chaque instant le <b>meilleur choix local</b>, <b>sans jamais revenir en arrière</b> (sans regarder ce qui se passera plus tard).</div>
<ul>
<li>Exemples du cours : sac à dos glouton (<b>non optimal</b>), Prim et Kruskal pour l'arbre couvrant minimal (<b>optimaux</b>), coloriage de graphe (non optimal a priori).</li>
</ul>
<h3>2. Rendu de monnaie</h3>
<ul>
<li>Glouton : toujours prendre la plus grande pièce ≤ somme restante.</li>
<li>Système <b>canonique</b> (euro : 1, 2, 5, 10, 20, 50, 100, 200) → le glouton est <b>optimal</b>.</li>
<li>Systèmes non canoniques → échec possible :<br>
— pièces {1,3,4} : 6 = 4+1+1 (3 pièces) alors que 3+3 = 2 pièces ;<br>
— pièces {1,7,10} : 14 = 10+1+1+1+1 (5 pièces) alors que 7+7 = 2 pièces.</li>
<li>TD : 87c = 50+20+10+5+2 (5 pièces) ; 1,76 € = 100+50+20+5+1 (5 pièces) ; 4,93 € = 200+200+50+20+20+2+1 (7 pièces).</li>
</ul>
<h3>3. Sac à dos glouton (capacité 10 kg, cours)</h3>
<table>
<tr><th>poids</th><td>2</td><td>2</td><td>2</td><td>3</td><td>5</td><td>5</td><td>8</td></tr>
<tr><th>valeur</th><td>1</td><td>1</td><td>1</td><td>7</td><td>10</td><td>10</td><td>13</td></tr>
<tr><th>val/poids</th><td>0.5</td><td>0.5</td><td>0.5</td><td>2.3</td><td>2</td><td>2</td><td>1.6</td></tr>
</table>
<ul>
<li>Glouton n°1 — poids croissant : 2+2+2+3 = 9 kg → valeur <b>10</b>.</li>
<li>Glouton n°2 — valeur décroissante : 8 kg (13) + 2 kg (1) → valeur <b>14</b>.</li>
<li>Glouton n°3 — ratio valeur/poids décroissant : 3 kg (7) + 5 kg (10) + 2 kg (1) → valeur <b>18</b>.</li>
<li><b>Optimum réel : 5+5 = 10 kg → valeur 20.</b> Aucune stratégie gloutonne ne le trouve ⇒ le glouton n'est pas optimal pour le sac à dos.</li>
</ul>
<h3>4. Arbre couvrant de poids minimal (MST)</h3>
<ul>
<li><b>Arbre couvrant</b> T de G : ensemble d'arêtes formant un arbre contenant <b>tous</b> les sommets ; poids w(T) = somme des poids.</li>
<li><b>Kruskal</b> : trier les arêtes par poids croissant ; ajouter chaque arête si elle <b>ne crée pas de cycle</b>.</li>
<li><b>Prim</b> : partir d'un sommet ; tant que T ne couvre pas tout, ajouter <b>l'arête sortante de T de poids minimal</b> (conserve la connexité).</li>
<li>Exemple du cours (7 sommets a…g) : MST = {a–d(5), c–e(5), d–f(6), a–b(7), b–e(7), e–g(9)}, poids total <b>39</b>. Kruskal et Prim trouvent le même ici.</li>
<li>Preuves du cours : Kruskal → T sans cycle par construction, connexe (sinon une arête entre U et V∖U aurait été ajoutée) ; minimalité par <b>échange d'arêtes</b> : T₂ = T ∖ {e} ∪ {e*}, w(T) ≤ w(T₂) ≤ … ≤ w(T*).</li>
</ul>
<h3>5. Sélection d'activités (chevauchement)</h3>
<ul>
<li>Stratégie du TD : trier par <b>heure de fin croissante</b>, choisir l'activité qui finit le plus tôt, éliminer les incompatibles, recommencer.</li>
<li>Pourquoi la fin et pas le début ? Finir tôt libère la place pour la suite ; une activité qui commence tôt peut être très longue et tout bloquer (ex. C [0,6[ ou J [2,14[ du TD).</li>
<li>TD 9 : activités A(1,4) B(3,5) C(0,6) D(5,7) E(3,9) F(5,9) G(6,10) H(8,11) I(8,12) J(2,14) K(12,16) → sélection <b>{A, D, H, K}</b> = 4 activités.</li>
</ul>
<h3>6. Voyageur de commerce (TSP)</h3>
<ul>
<li>Visiter chaque ville une seule fois puis revenir au point de départ (TD 9).</li>
<li>Glouton du <b>plus proche voisin</b> : à chaque étape, aller à la ville non visitée la plus proche.</li>
<li>TD 9 : depuis A → A,C,D,B,E,A = 2+4+1+6+3 = <b>16</b> ; mais A,C,B,D,E,A = 2+5+1+2+3 = <b>13</b> → le glouton ne garantit PAS le trajet minimal (rapide mais approché).</li>
</ul>`,
  flash:[
    {q:"Définition d'un algorithme glouton ?", a:"Construction étape par étape, meilleur choix local à chaque instant, sans retour en arrière."},
    {q:"Le glouton est-il optimal pour le rendu de monnaie en euros ?", a:"OUI — le système euro est canonique. Mais {1,3,4} ou {1,7,10} : NON."},
    {q:"6 à rendre avec {1,3,4} : glouton vs optimal ?", a:"Glouton : 4+1+1 = 3 pièces. Optimal : 3+3 = 2 pièces."},
    {q:"Kruskal : critère d'ajout d'une arête ?", a:"La plus petite arête qui NE CRÉE PAS DE CYCLE."},
    {q:"Prim : critère d'ajout ?", a:"La plus petite arête SORTANTE de l'arbre courant (qui conserve la connexité)."},
    {q:"Sélection d'activités : quel tri ?", a:"Par heure de FIN croissante (le tri par début échoue)."},
    {q:"Sac à dos glouton par ratio : optimal ?", a:"NON — exemple du cours : ratio donne 18, optimum = 20 (5kg+5kg)."},
    {q:"TSP plus proche voisin depuis A (TD9) ?", a:"A→C→D→B→E→A = 16, alors que 13 existe → pas optimal."},
    {q:"Kruskal et Prim sont-ils gloutons ?", a:"OUI, et pourtant ils donnent un MST optimal (preuve par échange d'arêtes)."},
  ]
},
{
  id:5, icon:"🧩", title:"Programmation dynamique",
  sources:"Programmation dynamique.pdf · TP 10 · TD 9",
  desc:"Sous-problèmes, mémoïsation vs bottom-up, Fibonacci, sac à dos DP, Bellman-Ford vu comme DP, plus longue sous-suite croissante (LIS), escalier, triangle de Pascal, rendu de monnaie optimal.",
  topics:["Principe & mémoïsation","Fibonacci & escalier","Sac à dos par DP","Rendu de monnaie optimal","Plus longue sous-suite croissante (LIS)","Triangle de Pascal"],
  fiche:`
<h3>1. Principe</h3>
<div class="formule">Programmation dynamique = ① découper en <b>sous-problèmes</b> (chercher une <b>équation de récurrence</b>, souvent en introduisant un paramètre) ; ② <b>stocker</b> les résultats pour ne jamais recalculer ; ③ réutiliser.</div>
<ul>
<li>Utile quand : les sous-problèmes <b>se répètent</b> et on cherche une solution <b>optimale</b>.</li>
<li><b>Bottom-up</b> (= la PD du cours) : du plus petit au plus grand, avec des boucles <code>for</code>.</li>
<li><b>Mémoïsation</b> : <b>top-down</b>, appels récursifs + mémoire des appels déjà faits (tableau / table de hachage ; en Python <code>@lru_cache</code>).</li>
</ul>
<h3>2. Fibonacci (exemple fondateur)</h3>
<ul>
<li>Récursif naïf : le même sous-problème est résolu plusieurs fois (arbre d'appels énorme) → inefficace (exponentiel).</li>
<li>Tableau F[0..n] → linéaire. Mieux : ne garder que les 2 derniers termes (<code>f0, f1 = f1, f0+f1</code>) → mémoire O(1).</li>
</ul>
<h3>3. Escalier (TP 10)</h3>
<div class="formule">dp[n] = dp[n−1] + dp[n−2] (monter 1 ou 2 marches) ; dp[0]=1, dp[1]=1.<br>n: 0→1, 1→1, 2→2, 3→3, 4→5, 5→8, 6→13 — c'est la suite de Fibonacci.</div>
<h3>4. Sac à dos par DP (cours)</h3>
<div class="formule">v[c][k] = valeur max d'un sac de capacité c avec les objets o₁…o_k.<br>
v[c][0] = 0 ;  v[c][k] = max( v[c][k−1] , v[c−p_k][k−1] + v_k ) — le 2ᵉ terme seulement si c−p_k ≥ 0.<br>
<b>Complexité : O(nC)</b>. Mémoire optimisable : il suffit de la colonne k−1.</div>
<ul>
<li>« sans prendre o_k » vs « en prenant o_k » : c'est LE schéma de raisonnement à connaître.</li>
<li>TP 10 : capacité 10, A(2 kg,6) B(3,8) C(4,7) D(5,12) → valeur max <b>26</b> avec <b>{A, B, D}</b> (10 kg pile).</li>
<li>Contrairement au glouton, la DP <b>garantit l'optimalité</b> (elle examine implicitement tous les choix).</li>
</ul>
<h3>5. Rendu de monnaie optimal (TP 10, pièces {1,3,4})</h3>
<div class="formule">dp[0]=0 ; dp[i] = 1 + min( dp[i−1], dp[i−3], dp[i−4] ) (termes existants seulement)</div>
<table>
<tr><th>i</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
<tr><th>dp[i]</th><td>0</td><td>1</td><td>2</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
</table>
<ul><li>6 : glouton 3 pièces / DP 2 pièces (3+3). 10 : glouton 4 / optimal 3 (3+3+4).</li></ul>
<h3>6. Bellman-Ford = de la DP</h3>
<ul>
<li>d_k(v) = poids min d'un chemin de r à v avec au plus k arêtes ; d_{k+1}(v) = min over (u,v)∈E ( d_k(u) + w(u,v) ).</li>
<li>Sous-chemin d'un PCC = un PCC → <b>sous-structure optimale</b>. Complexité O(np).</li>
</ul>
<h3>7. LIS — plus longue sous-suite croissante</h3>
<div class="formule">L[k] = longueur de la plus longue sous-suite croissante terminant en T[k].<br>
L[k] = 1 + max{ L[i] : i ≤ k et T[i] ≤ T[k] } (max vide → L[k] = 1)</div>
<ul>
<li>Cours : T = [8,1,3,7,5,6,4] → L = [1,1,2,3,3,4,3] → réponse <b>4</b> (ex : 1,3,5,6).</li>
<li>TP : [3,1,8,2,5] → L = [1,1,2,2,3] → réponse <b>3</b> (ex : 1,2,5).</li>
<li>Annexe cours : théorème d'Erdős-Szekeres — T de taille n contient une sous-suite croissante OU décroissante de longueur ⌊√n⌋.</li>
</ul>
<h3>8. Triangle de Pascal (TP 10)</h3>
<div class="formule">C(n,k) = 1 si k=0 ou k=n ; sinon C(n,k) = C(n−1,k−1) + C(n−1,k)</div>
<ul>
<li>Ligne 5 : 1 5 10 10 5 1. C(5,2)=10, C(5,3)=10, C(6,3)=20 (il faut C(5,2) et C(5,3)).</li>
<li>Récursif naïf : recalculs massifs → le tableau (DP) rend le calcul polynomial.</li>
</ul>`,
  flash:[
    {q:"Les 2 étapes de la méthode DP (cours) ?", a:"① Trouver une équation de récurrence (souvent en ajoutant un paramètre) ; ② stocker les résultats des sous-problèmes."},
    {q:"Bottom-up vs mémoïsation ?", a:"Bottom-up : boucles for, du petit au grand. Mémoïsation : top-down, récursif + cache (lru_cache)."},
    {q:"Récurrence du sac à dos DP ?", a:"v[c][k] = max( v[c][k−1], v[c−p_k][k−1] + v_k ) si c−p_k ≥ 0 ; v[c][0]=0."},
    {q:"Complexité du sac à dos DP ?", a:"O(nC) — n objets × capacité C."},
    {q:"Récurrence LIS ?", a:"L[k] = 1 + max{L[i] : i≤k, T[i]≤T[k]}."},
    {q:"LIS de [8,1,3,7,5,6,4] ?", a:"4 — par exemple 1,3,5,6."},
    {q:"dp escalier ?", a:"dp[n] = dp[n-1] + dp[n-2] → Fibonacci (dp[6]=13)."},
    {q:"Pourquoi Fibonacci naïf est lent ?", a:"Les mêmes sous-problèmes (F3, F4…) sont recalculés un nombre exponentiel de fois."},
    {q:"Sac à dos TP10 (cap 10, A2/6 B3/8 C4/7 D5/12) ?", a:"26 avec {A,B,D} = 10 kg."},
    {q:"Pourquoi la DP bat le glouton sur la monnaie {1,3,4} ?", a:"Elle compare TOUTES les façons (dp[i-1], dp[i-3], dp[i-4]) au lieu d'un seul choix local."},
  ]
}
];

/* Examens blancs fixes (IDs de questions, définis dans les fichiers q-*.js) */
window.MOCK_EXAMS = [
  {
    id:"exam1", title:"Examen blanc n°1 — Parcours complet",
    desc:"25 questions sur les 5 chapitres, difficulté progressive. Barème 1 pt/question.",
    minutes:60,
    ids:["G01","G05","G09","G14","G18","A01","A06","A12","A19","A30","P01","P06","P11","P17","P22","L01","L06","L12","L18","L25","D01","D07","D13","D20","D27"]
  },
  {
    id:"exam2", title:"Examen blanc n°2 — Raisonnement & pièges",
    desc:"25 questions plus dures : traces, code, cas limites et pièges du professeur.",
    minutes:60,
    ids:["G21","G24","G28","G33","G36","A24","A33","A38","A41","A45","P26","P29","P32","P35","P38","L28","L31","L35","L38","L41","D30","D33","D36","D39","D42"]
  }
];
