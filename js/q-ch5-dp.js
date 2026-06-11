/* ============================================================
   Chapitre 5 — Programmation dynamique
   (Programmation dynamique.pdf, TP 10, TD 9)
   ============================================================ */
(function(){

const TAB_SACDP = `<table><tr><th>Objet</th><td>A</td><td>B</td><td>C</td><td>D</td></tr>
<tr><th>Poids</th><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>Valeur</th><td>6</td><td>8</td><td>7</td><td>12</td></tr></table>
<p style="font-size:.85rem;color:var(--txt3)">Sac à dos du TP 10 — capacité <b>10 kg</b>, résolution par programmation dynamique.</p>`;

const TAB_LIS_C = `<p>T = [8, 1, 3, 7, 5, 6, 4] (exemple du cours)</p>`;
const TAB_LIS_TP = `<p>Tableau du TP 10 : [3, 1, 8, 2, 5]</p>`;

const Q = [

{id:"D01", topic:"Principe & mémoïsation", type:"qcm", diff:1,
q:`D'après le TP 10, la programmation dynamique consiste à :`,
opts:[`Découper un problème en sous-problèmes, mémoriser les résultats déjà calculés, et les réutiliser au lieu de les recalculer`,`Choisir à chaque étape la meilleure décision locale sans revenir en arrière`,`Trier les données puis appliquer une recherche dichotomique`,`Exécuter le programme plusieurs fois et garder la meilleure exécution`],
ans:0,
exp:`<div class="why">Définition encadrée du TP 10 : « <b>découper</b> un problème en sous-problèmes ; <b>mémoriser</b> les résultats déjà calculés ; <b>réutiliser</b> ces résultats au lieu de les recalculer ».</div>
<ul><li>Option 2 est la définition du <b>glouton</b> — l'opposé philosophique : le glouton ne considère qu'un choix, la DP les compare tous.</li></ul>`},

{id:"D02", topic:"Principe & mémoïsation", type:"qcm", diff:1,
q:`La programmation dynamique est particulièrement utile lorsque… (TP 10)`,
opts:[`Les sous-problèmes se répètent ET on cherche une solution optimale`,`Le problème est trop petit pour un glouton`,`Les données sont déjà triées`,`Le problème n'a pas de récurrence`],
ans:0,
exp:`<div class="why">TP 10 : « Elle est particulièrement utile lorsque : les sous-problèmes <b>se répètent</b> ; on cherche une solution <b>optimale</b> ». Si les sous-problèmes ne se répètent jamais, mémoriser ne sert à rien.</div>`},

{id:"D03", topic:"Principe & mémoïsation", type:"qcm", diff:2,
q:`Le cours donne la méthode en deux temps pour résoudre un problème de programmation dynamique :`,
opts:[`① Chercher une équation de récurrence (souvent en introduisant un paramètre) ; ② stocker en mémoire les résultats des sous-problèmes`,`① Trier les entrées ; ② appliquer un glouton`,`① Écrire la version récursive naïve ; ② l'exécuter plus vite`,`① Dessiner le graphe ; ② appliquer Dijkstra`],
ans:0,
exp:`<div class="why">Diapos « Programmation dynamique » : « ① Chercher une <b>équation de récurrence</b>. Souvent, cela demande d'introduire un <b>paramètre</b>. ② <b>Stocker en mémoire</b> les résultats des sous-problèmes pour éviter de les calculer plusieurs fois. »</div>
<div class="trap-note">« Introduire un paramètre » : c'est le i de OPT(i, v) dans Bellman-Ford, le k de v[c][k] dans le sac à dos. Repérer le bon paramètre = 80 % du travail en exercice.</div>`},

{id:"D04", topic:"Principe & mémoïsation", type:"qcm", diff:2,
q:`Quelle est la différence entre la programmation dynamique (bottom-up) et la <b>mémoïsation</b> ?`,
opts:[`Bottom-up : on résout du plus petit au plus grand avec des boucles for ; mémoïsation : top-down, on part du problème initial avec des appels récursifs + un cache`,`La mémoïsation ne stocke rien`,`Le bottom-up est toujours récursif`,`Ce sont deux noms du même code`],
ans:0,
exp:`<div class="why">Diapos « Mémoïsation » : « La programmation dynamique est une stratégie <b>bottom-up</b> : on résout les problèmes du plus petit au plus grand. On utilise des boucles for. La mémoïsation est similaire mais avec une stratégie <b>top-down</b> : on part du problème initial pour le décomposer. On utilise des appels récursifs. »</div>
<ul><li>Les deux stockent les résultats (tableau ou table de hachage) — c'est la direction du calcul qui change.</li></ul>`},

{id:"D05", topic:"Principe & mémoïsation", type:"vf", diff:2,
q:`<b>Vrai ou Faux</b> — La mémoïsation conserve la structure récursive du code : on mémorise les arguments pour lesquels la fonction a déjà été calculée.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai.</b> Cours : « on mémorise (dans un tableau ou une table de hachage) les arguments pour lesquels la fonction récursive a déjà été calculée ». Le code reste récursif (top-down) mais chaque sous-problème n'est calculé qu'une fois.</div>`},

{id:"D06", topic:"Principe & mémoïsation", type:"qcm", diff:2,
q:`Dans l'exemple Python du cours :
<pre>from functools import lru_cache

@lru_cache(maxsize=None)
def fibo(n):
    if n <= 1: return 1
    return fibo(n - 1) + fibo(n - 2)</pre>
Quel est le rôle de <code>@lru_cache</code> ?`,
opts:[`Se souvenir des appels déjà effectués pour éviter de refaire plusieurs fois le même appel récursif`,`Accélérer l'addition des grands nombres`,`Limiter la profondeur de récursion`,`Transformer la récursion en boucle for`],
ans:0,
exp:`<div class="why">Cours : « lru_cache permet de <b>se souvenir des appels déjà effectués</b> et éviter de faire plusieurs fois le même appel récursif ». C'est la mémoïsation automatique de Python.</div>
<ul><li>Le code reste récursif (il n'est pas réécrit en boucle) — c'est tout l'intérêt : 2 lignes pour passer d'exponentiel à linéaire.</li></ul>`},

{id:"D07", topic:"Fibonacci & escalier", type:"qcm", diff:2,
q:`Pourquoi la version récursive naïve de Fibonacci est-elle inefficace ?`,
opts:[`Le même sous-problème est résolu plusieurs fois, ce qui est inutile (l'arbre d'appels explose)`,`Python est un langage lent`,`La récursivité est toujours plus lente qu'une boucle du même nombre d'étapes`,`La suite de Fibonacci croît trop vite`],
ans:0,
exp:`<div class="why">Diapo « Problème » du cours : « le <b>même sous-problème est résolu plusieurs fois</b>, ce qui est inutile et inefficace » — l'arbre d'appels de F₇ recalcule F₅ deux fois, F₄ trois fois, F₃ cinq fois…</div>
<ul><li>Ce n'est pas la récursivité en soi qui coûte, c'est la <b>redondance</b> : la version mémoïsée est récursive ET rapide.</li></ul>`},

{id:"D08", topic:"Fibonacci & escalier", type:"qcm", diff:3,
q:`Le cours donne une 3ᵉ version de Fibonacci :
<pre>def fibo(n):
    f0, f1 = 0, 1
    for i in range(n - 1):
        f0, f1 = f1, f0 + f1
    return f1</pre>
Quel est son avantage par rapport à la version avec tableau F[0..n] ?`,
opts:[`La mémoire : on ne garde que les 2 derniers termes au lieu de tout le tableau`,`Elle fait moins d'additions`,`Elle marche pour n négatif`,`Aucun : c'est exactement pareil`],
ans:0,
exp:`<div class="why">Cours : « Dans le cas de la suite de Fibonacci, on peut mémoriser <b>seulement les 2 derniers termes</b> ». Même temps de calcul (une boucle), mais mémoire constante au lieu de proportionnelle à n.</div>
<div class="trap-note">Cette optimisation « ne garder que ce dont la récurrence a besoin » revient pour le sac à dos (colonne k−1) et Bellman-Ford (d et d'). Trois exemples, une seule idée — parfait pour une question de synthèse.</div>`},

{id:"D09", topic:"Fibonacci & escalier", type:"qcm", diff:2,
q:`Dans l'arbre d'appels de <code>fibo(7)</code> naïf dessiné en cours, combien de fois le sous-problème <b>F₅</b> est-il calculé ?`,
opts:["2 fois","1 fois","5 fois","7 fois"],
ans:0,
exp:`<div class="why">F₇ appelle F₆ et F₅ ; F₆ appelle F₅ et F₄ → F₅ est calculé <b>2 fois</b> (une fois sous F₇, une fois sous F₆). Et chacune de ces branches recalcule à son tour F₄, F₃… d'où l'explosion.</div>
<div class="trap-note">Avec mémoïsation : chaque Fᵢ est calculé exactement UNE fois — comparaison à savoir expliquer avec le dessin de l'arbre.</div>`},

{id:"D10", topic:"Fibonacci & escalier", type:"fill", diff:2,
q:`TP 10, exercice Escalier — un enfant monte 1 ou 2 marches à chaque pas ; dp[0]=1, dp[1]=1, dp[2]=2. Combien de façons de monter <b>4 marches</b> ?`,
accept:["5","cinq"], placeholder:"un nombre", ans:"5",
exp:`<div class="why">dp[n] = dp[n−1] + dp[n−2] : dp[3] = 2+1 = 3 ; dp[4] = 3+2 = <b>5</b>.</div>
<ul><li>Les 5 façons : 1+1+1+1, 1+1+2, 1+2+1, 2+1+1, 2+2.</li></ul>`},

{id:"D11", topic:"Fibonacci & escalier", type:"fill", diff:2,
q:`Même exercice : combien de façons de monter <b>6 marches</b> ?`,
accept:["13","treize"], placeholder:"un nombre", ans:"13",
exp:`<div class="why">Table complète : dp = 1, 1, 2, 3, 5, 8, <b>13</b> pour n = 0…6. (dp[5] = 5+3 = 8 ; dp[6] = 8+5 = 13.)</div>
<div class="trap-note">L'« observation » attendue par le TP : c'est la suite de <b>Fibonacci</b>.</div>`},

{id:"D12", topic:"Fibonacci & escalier", type:"qcm", diff:3,
q:`Pourquoi la récurrence de l'escalier est-elle <code>dp[n] = dp[n−1] + dp[n−2]</code> ?`,
opts:[`Le DERNIER pas est soit 1 marche (il restait n−1 à monter), soit 2 marches (il restait n−2) — deux familles disjointes qui couvrent tout`,`Parce qu'on additionne toujours les deux cases précédentes en DP`,`Parce que n−1 et n−2 sont les diviseurs de n`,`C'est une approximation expérimentale`],
ans:0,
exp:`<div class="why">Chaque façon de monter n marches se termine par un pas de 1 (précédé d'une façon de monter n−1) ou un pas de 2 (précédé d'une façon de monter n−2). Ces deux ensembles sont disjoints et couvrent tous les cas → on ADDITIONNE les comptes.</div>
<div class="trap-note">Savoir JUSTIFIER une récurrence (et pas seulement la réciter) est ce qui distingue les copies : « classer selon le dernier choix » est l'argument passe-partout.</div>`},

{id:"D13", topic:"Fibonacci & escalier", type:"vf", diff:1,
q:`<b>Vrai ou Faux</b> — Le nombre de façons de monter l'escalier (TP 10) suit la suite de Fibonacci.`,
opts:["Vrai","Faux"], ans:0,
exp:`<div class="why"><b>Vrai</b> — question 4.1 du TP (« Quel lien avec la suite de Fibonacci ? ») : même récurrence u(n) = u(n−1) + u(n−2), avec dp = 1, 1, 2, 3, 5, 8, 13…</div>`},

{id:"D14", topic:"Fibonacci & escalier", type:"qcm", diff:4, trap:true,
q:`Dans la table de l'escalier, pourquoi pose-t-on <b>dp[0] = 1</b> et non 0 ?`,
opts:[`Il existe exactement UNE façon de monter 0 marche : ne rien faire — et ce 1 est nécessaire pour que dp[2] = dp[1] + dp[0] = 2 soit correct`,`C'est une erreur du TP`,`Parce que dp[0] représente la première marche`,`Par convention arbitraire sans conséquence`],
ans:0,
exp:`<div class="why">dp[2] doit valoir 2 (1+1 ou 2). Avec dp[0] = 0 on obtiendrait dp[2] = dp[1] + dp[0] = 1 : faux. La « façon vide » compte pour 1 — c'est cohérent et indispensable au calcul.</div>
<div class="trap-note">Les cas de base font ou défont une DP : vérifiez-les toujours en recalculant à la main la première valeur non triviale (ici dp[2] = 2, donné par l'énoncé du TP).</div>`},

{id:"D15", topic:"Sac à dos par DP", type:"qcm", diff:2,
q:`Dans la résolution du sac à dos par programmation dynamique (cours), que représente <b>v[c][k]</b> ?`,
opts:[`La valeur maximum que l'on peut mettre dans un sac de capacité c en ne considérant que les objets o₁, …, o_k`,`La valeur de l'objet k s'il pèse c`,`Le poids total des k premiers objets`,`Le nombre d'objets qui tiennent dans c kg`],
ans:0,
exp:`<div class="why">Définition du cours : « Soit v[c][k] la valeur maximum que l'on peut mettre dans un sac de capacité <b>c</b>, en ne considérant que les objets <b>o₁, …, o_k</b> ». Deux paramètres = la « capacité disponible » et le « nombre d'objets considérés » (TP 10 : DP[i][w]).</div>
<div class="trap-note">Énoncer précisément la signification du tableau est la première chose notée dans une question DP. Apprenez cette phrase par cœur.</div>`},

{id:"D16", topic:"Sac à dos par DP", type:"qcm", diff:2,
q:`Complétez la récurrence du sac à dos (si c − p_k ≥ 0) :
<pre>v[c][k] = max( v[c][k−1] ,  ??? )</pre>`,
opts:[`v[c − p_k][k−1] + v_k`,`v[c][k] + v_k`,`v[c − v_k][k−1] + p_k`,`v[c − p_k][k] + v_k`],
ans:0,
exp:`<div class="why">Les deux cas du cours : « <b>sans prendre o_k</b> » → v[c][k−1] ; « <b>en prenant o_k</b> (si c − p_k ≥ 0) » → v[c − p_k][k−1] + v_k : on réserve p_k kilos et on gagne v_k.</div>
<ul><li>Option 3 échange poids et valeur — l'erreur d'étourderie classique : on SOUSTRAIT le poids (contrainte), on AJOUTE la valeur (objectif).</li><li>Option 4 utilise k au lieu de k−1 : l'objet pourrait être pris deux fois !</li></ul>`},

{id:"D17", topic:"Sac à dos par DP", type:"qcm", diff:2,
q:`Pourquoi initialise-t-on <b>v[c][0] = 0</b> pour tout c ?`,
opts:[`Avec 0 objet considéré, la valeur maximale est forcément 0, quelle que soit la capacité`,`Parce que le sac est trop petit`,`Pour éviter une division par zéro`,`C'est un choix arbitraire`],
ans:0,
exp:`<div class="why">k = 0 → on ne considère aucun objet → rien à mettre dans le sac → valeur 0. Le cas de base reflète simplement le sens de v[c][k].</div>`},

{id:"D18", topic:"Sac à dos par DP", type:"qcm", diff:1,
q:`Quelle est la complexité de la résolution du sac à dos par programmation dynamique (n objets, capacité C) ?`,
opts:["O(nC)","O(n + C)","O(2ⁿ)","O(n log C)"],
ans:0,
exp:`<div class="why">Le cours conclut : « Complexité : <b>O(nC)</b> » — la table a (C+1) lignes × n colonnes et chaque case se remplit en temps constant (un max de 2 valeurs).</div>
<div class="trap-note">À comparer avec l'exploration exhaustive des 2ⁿ sous-ensembles : la DP transforme un problème exponentiel en remplissage de tableau.</div>`},

{id:"D19", topic:"Sac à dos par DP", type:"fill", diff:3,
q:`${TAB_SACDP}Quelle est la <b>valeur maximale</b> que l'on peut emporter (capacité 10 kg) ?`,
accept:["26"], placeholder:"un nombre", ans:"26",
exp:`<div class="why">Optimum : <b>A + B + D</b> = 2+3+5 = 10 kg pile, valeur 6+8+12 = <b>26</b>.</div>
<ul><li>Autres combinaisons : A+B+C = 9 kg → 21 ; A+C+D = 11 kg ✘ ; B+C+D = 12 kg ✘. La DP trouve 26 en remplissant DP[i][w].</li></ul>`},

{id:"D20", topic:"Sac à dos par DP", type:"qcm", diff:3,
q:`${TAB_SACDP}Quels objets composent la solution optimale (valeur 26) ?`,
opts:["A, B et D","A, B et C","B et D","A, C et D"],
ans:0,
exp:`<div class="why">{A, B, D} : 2+3+5 = 10 kg ≤ 10 ✔, valeur 26. {A,B,C} ne fait que 21 ; {B,D} fait 20 ; {A,C,D} pèse 11 kg → interdit.</div>
<div class="trap-note">Pour retrouver les objets à partir de la table : on part de DP[n][C] et on regarde si la valeur vient de la ligne du dessus (objet non pris) ou d'un saut de capacité (objet pris).</div>`},

{id:"D21", topic:"Sac à dos par DP", type:"fill", diff:4,
q:`${TAB_SACDP}Calcul intermédiaire de la table : que vaut <b>v[5][2]</b> (capacité 5, objets A et B seulement) ?`,
accept:["14"], placeholder:"un nombre", ans:"14",
exp:`<div class="why">v[5][2] = max( v[5][1] , v[5−3][1] + 8 ) = max( 6 , v[2][1] + 8 ) = max( 6 , 6+8 ) = <b>14</b> : on prend A (2 kg) et B (3 kg) = 5 kg pile.</div>
<div class="trap-note">Remplir une case isolée de la table est une question d'examen très efficace : elle vérifie que vous savez appliquer la récurrence, pas juste la réciter. Entraînez-vous sur 2-3 cases.</div>`},

{id:"D22", topic:"Sac à dos par DP", type:"qcm", diff:3,
q:`TP 10, partie analyse : pourquoi la programmation dynamique <b>garantit-elle l'optimalité</b> du sac à dos là où le glouton échoue ?`,
opts:[`Pour chaque objet et chaque capacité, elle compare LES DEUX options (prendre / ne pas prendre) et garde la meilleure : aucun choix n'est définitif a priori`,`Parce qu'elle est plus rapide`,`Parce qu'elle trie mieux les objets`,`Parce qu'elle utilise des nombres réels`],
ans:0,
exp:`<div class="why">La récurrence max(sans o_k, avec o_k) examine <b>implicitement toutes les combinaisons</b> via les sous-problèmes — au lieu de s'engager sur un seul critère local (poids, valeur ou ratio) comme le glouton. C'est la réponse attendue aux questions « Quelle différence avec le sac à dos glouton ? Pourquoi la DP garantit-elle l'optimalité ? » du TP.</div>
<div class="trap-note">Formule à retenir : le glouton CHOISIT, la DP COMPARE. Coût : O(nC) au lieu de O(n log n) — l'optimalité se paie.</div>`},

{id:"D23", topic:"Rendu de monnaie optimal", type:"qcm", diff:2,
q:`TP 10 — rendu de monnaie optimal avec les pièces [1, 3, 4]. Quelle est la récurrence pour dp[i], le nombre minimal de pièces pour la somme i ?`,
opts:[`dp[i] = 1 + min( dp[i−1], dp[i−3], dp[i−4] ) (sur les indices valides)`,`dp[i] = dp[i−1] + dp[i−3] + dp[i−4]`,`dp[i] = min(i−1, i−3, i−4)`,`dp[i] = 1 + max( dp[i−1], dp[i−3], dp[i−4] )`],
ans:0,
exp:`<div class="why">Aide du TP : « Pour calculer dp[i] on cherche <b>1 + min(dp[i−1], dp[i−3], dp[i−4])</b> lorsque cela est possible ». La dernière pièce posée vaut 1, 3 ou 4 → il reste i−1, i−3 ou i−4 à rendre au mieux ; le +1 compte la pièce posée.</div>
<ul><li>Additionner (option 2) compterait des COMBINAISONS, pas un minimum de pièces.</li><li>max (option 4) donnerait la pire façon de rendre — contresens.</li></ul>`},

{id:"D24", topic:"Rendu de monnaie optimal", type:"fill", diff:2,
q:`Pièces [1, 3, 4] : que vaut <b>dp[2]</b> (nombre minimal de pièces pour 2) ?`,
accept:["2","deux"], placeholder:"un nombre", ans:"2",
exp:`<div class="why">Pour 2 : pas de pièce de 2 → seule option 1+1 → dp[2] = 1 + dp[1] = <b>2</b>. (dp[i−3] et dp[i−4] n'existent pas pour i = 2.)</div>
<div class="trap-note">« Lorsque cela est possible » : pour les petits i, certains termes du min sortent du tableau et sont simplement ignorés. Oublier cette règle fait planter la trace.</div>`},

{id:"D25", topic:"Rendu de monnaie optimal", type:"qcm", diff:3,
q:`Pièces [1, 3, 4] : quelle est la table dp[0..8] complète ?`,
opts:[`0, 1, 2, 1, 1, 2, 2, 2, 2`,`0, 1, 2, 1, 1, 2, 3, 2, 2`,`0, 1, 1, 1, 1, 2, 2, 2, 2`,`1, 1, 2, 1, 1, 2, 2, 2, 2`],
ans:0,
exp:`<div class="why">dp[0]=0 ; dp[1]=1 ; dp[2]=2 (1+1) ; dp[3]=1 ; dp[4]=1 ; dp[5]=1+min(dp4,dp2,dp1)=1+1=2 (4+1) ; dp[6]=1+min(dp5,dp3,dp2)=1+1=<b>2</b> (3+3) ; dp[7]=1+min(dp6,dp4,dp3)=1+1=2 (3+4) ; dp[8]=1+min(dp7,dp5,dp4)=1+1=2 (4+4).</div>
<ul><li>Option 2 se trompe sur dp[6] : le min passe par dp[3]=1 (pièce de 3 puis somme 3) → 2, pas 3. C'est précisément là que le glouton échoue, pas la DP !</li></ul>`},

{id:"D26", topic:"Rendu de monnaie optimal", type:"fill", diff:3,
q:`Pièces [1, 3, 4] : que vaut <b>dp[7]</b>, et avec quelles pièces ?`,
accept:["2","deux"], placeholder:"nombre minimal de pièces", ans:"2",
exp:`<div class="why">dp[7] = 1 + min(dp[6]=2, dp[4]=1, dp[3]=1) = <b>2</b> — atteint par <b>3 + 4</b>. (Le glouton aussi trouve 4+3 ici : il n'échoue pas pour TOUTES les sommes.)</div>`},

{id:"D27", topic:"Rendu de monnaie optimal", type:"qcm", diff:3,
q:`Pièces [1, 3, 4], somme = <b>10</b> : comparez glouton et programmation dynamique.`,
opts:[`Glouton : 4+4+1+1 = 4 pièces ; DP : 3+3+4 = 3 pièces`,`Les deux donnent 3 pièces`,`Glouton : 3 pièces ; DP : 4 pièces`,`Les deux donnent 4 pièces`],
ans:0,
exp:`<div class="why">Glouton : 10 → 4 (6) → 4 (2) → 1 (1) → 1 : <b>4 pièces</b>. DP : dp[10] = 1 + min(dp[9], dp[7], dp[6]) = 1 + min(3, 2, 2) = <b>3</b> → ex. 4+3+3. La DP « voit » que terminer par une pièce de 3 ou 4 ramène à dp[7] ou dp[6] = 2.</div>
<div class="trap-note">La DP ne peut JAMAIS être battue par le glouton (elle minimise sur tous les choix, y compris le choix glouton). Si votre trace donne mieux au glouton, il y a une erreur.</div>`},

{id:"D28", topic:"Rendu de monnaie optimal", type:"qcm", diff:4, trap:true,
q:`Un étudiant écrit pour les pièces [1, 3, 4] : <code>dp[i] = 1 + min(dp[i−1], dp[i−2], dp[i−3])</code>. Quelle est l'erreur ?`,
opts:[`Les indices doivent correspondre aux PIÈCES disponibles : i−1, i−3, i−4 (il n'existe pas de pièce de 2, mais il existe une pièce de 4)`,`Il faut un max au lieu d'un min`,`Il manque le cas dp[i−5]`,`Aucune erreur`],
ans:0,
exp:`<div class="why">Chaque terme dp[i−p] correspond à « poser une pièce de valeur p en dernier ». Le système est {1, 3, 4} → les reculs valides sont i−1, i−<b>3</b>, i−<b>4</b>. dp[i−2] inventerait une pièce de 2 ; et l'oubli de dp[i−4] ferait rater 8 = 4+4.</div>
<div class="trap-note">Question « trouver l'erreur » type : vérifiez TOUJOURS que les indices de la récurrence se déduisent des données de l'énoncé (ici les valeurs des pièces), pas d'un schéma appris par cœur.</div>`},

{id:"D29", topic:"Plus longue sous-suite croissante (LIS)", type:"qcm", diff:2,
q:`Dans le cours, pour la plus longue sous-suite croissante (LIS), que représente <b>L[k]</b> ?`,
opts:[`La longueur d'une plus longue sous-suite croissante TERMINANT en T[k]`,`La longueur de la plus longue sous-suite croissante de T[0..k] (où qu'elle se termine)`,`Le plus grand élément parmi T[0..k]`,`Le nombre d'éléments inférieurs à T[k]`],
ans:0,
exp:`<div class="why">Définition du cours : « Soit L[k] la longueur d'une plus longue sous-suite croissante <b>terminant en T[k]</b> (de la forme T[i₁] ≤ … ≤ T[i_p] = T[k]) ».</div>
<div class="trap-note">« Terminant en T[k] » est LE détail qui rend la récurrence possible — et qui oblige à prendre le MAX du tableau à la fin (voir question piège plus loin).</div>`},

{id:"D30", topic:"Plus longue sous-suite croissante (LIS)", type:"qcm", diff:2,
q:`Quelle est la récurrence de la LIS (cours / TP 10) ?`,
opts:[`L[k] = 1 + max{ L[i] : i ≤ k et T[i] ≤ T[k] } (1 si aucun tel i)`,`L[k] = L[k−1] + 1 si T[k] > T[k−1], sinon 1`,`L[k] = max(L[k−1], L[k−2])`,`L[k] = k`],
ans:0,
exp:`<div class="why">Cours : « Comme on ne connaît pas i_{p−1}, on essaie toutes les possibilités et on conserve le maximum : <b>L[k] = 1 + max L[i]</b> sur les i ≤ k avec T[i] ≤ T[k] ». Aide du TP : « dp[i] = 1 + max(dp[j]) pour tous les éléments précédents plus petits ».</div>
<ul><li>Option 2 ne regarde QUE l'élément immédiatement précédent : faux (dans [3,1,8,2,5], 5 prolonge 2 qui n'est pas son voisin direct… si, il l'est — mais 2 prolonge 1, pas 8 son voisin).</li></ul>`},

{id:"D31", topic:"Plus longue sous-suite croissante (LIS)", type:"fill", diff:3,
q:`${TAB_LIS_C}Quelle est la longueur maximale d'une sous-suite croissante de T ?`,
accept:["4","quatre"], placeholder:"un nombre", ans:"4",
exp:`<div class="why">Réponse du cours : <b>4</b> — par exemple 1, 3, 5, 6 (T = [8, <b>1</b>, <b>3</b>, 7, <b>5</b>, <b>6</b>, 4]).</div>
<ul><li>Table L = [1, 1, 2, 3, 3, 4, 3] : le max est L[6] = 4 (indices à partir de 1).</li></ul>`},

{id:"D32", topic:"Plus longue sous-suite croissante (LIS)", type:"qcm", diff:3,
q:`${TAB_LIS_C}Quelle est la table L complète (L[k] = LIS terminant en T[k]) ?`,
opts:[`[1, 1, 2, 3, 3, 4, 3]`,`[1, 1, 2, 3, 4, 5, 6]`,`[1, 2, 3, 4, 5, 6, 7]`,`[1, 1, 2, 2, 3, 3, 4]`],
ans:0,
exp:`<div class="why">8→1 (rien avant) ; 1→1 (rien de ≤ avant) ; 3→2 (après 1) ; 7→3 (1,3,7) ; 5→3 (1,3,5) ; 6→<b>4</b> (1,3,5,6) ; 4→3 (1,3,4).</div>
<ul><li>Le cours vérifie L[6] = 3 pour T[6] = 4 : « LIS terminant en T[6] (= 4) : 8, <b>1</b>, <b>3</b>, 7, 5, 6, <b>4</b> → L[6] = 3 » (indices du cours à partir de 0 pour cet exemple).</li></ul>
<div class="trap-note">Remplissez L case par case en notant à chaque fois QUEL prédécesseur réalise le max — c'est aussi comme ça qu'on reconstruit la sous-suite.</div>`},

{id:"D33", topic:"Plus longue sous-suite croissante (LIS)", type:"fill", diff:3,
q:`${TAB_LIS_TP}Quelle est la longueur de la plus longue sous-suite croissante ?`,
accept:["3","trois"], placeholder:"un nombre", ans:"3",
exp:`<div class="why">L = [1, 1, 2, 2, 3] : 3→1 ; 1→1 ; 8→2 (3,8 ou 1,8) ; 2→2 (1,2) ; 5→<b>3</b> (1,2,5). Réponse : <b>3</b>, une suite possible : <b>1, 2, 5</b> (résultat attendu du TP).</div>`},

{id:"D34", topic:"Plus longue sous-suite croissante (LIS)", type:"qcm", diff:3,
q:`${TAB_LIS_TP}Pour T[5] = 5 (dernier élément), quels prédécesseurs participent au max de la récurrence dp[5] = 1 + max(dp[j]) ?`,
opts:[`3, 1 et 2 (tous ≤ 5) → dp = 1 + max(1, 1, 2) = 3`,`Seulement 2 (le voisin immédiat)`,`8 aussi, car il est avant 5`,`Aucun : 5 est le dernier élément`],
ans:0,
exp:`<div class="why">On considère TOUS les éléments précédents <b>plus petits ou égaux</b> : 3 (dp=1), 1 (dp=1), 2 (dp=2). 8 > 5 est exclu (la sous-suite doit rester croissante). Max = 2 → dp[5] = 3.</div>
<div class="trap-note">Deux conditions à vérifier pour chaque j : il est AVANT (j < k) et il est PLUS PETIT (T[j] ≤ T[k]). En oublier une = table fausse.</div>`},

{id:"D35", topic:"Plus longue sous-suite croissante (LIS)", type:"qcm", diff:4, trap:true,
q:`Pour T = [8, 1, 3, 7, 5, 6, 4] du cours, L = [1, 1, 2, 3, 3, 4, 3]. Un étudiant répond « la LIS vaut L[dernier] = 3 ». Pourquoi est-ce faux ?`,
opts:[`La réponse est max(L) = 4 : la meilleure sous-suite ne se termine pas forcément au dernier élément du tableau`,`Il fallait répondre L[0] = 1`,`La table L est fausse`,`Ce n'est pas faux : 3 est la bonne réponse`],
ans:0,
exp:`<div class="why">L[k] = LIS <b>terminant en T[k]</b>. La meilleure (1,3,5,6) se termine en T = 6 (avant-dernier élément), pas en 4. La réponse finale est donc <b>max sur k de L[k] = 4</b>.</div>
<div class="trap-note">LE piège de la LIS : confondre « valeur de la dernière case » et « max du tableau ». Le cours choisit volontairement un exemple où le tableau finit par un petit élément (4) pour vous le faire remarquer.</div>`},

{id:"D36", topic:"Principe & mémoïsation", type:"qcm", diff:3,
q:`Le cours de programmation dynamique reprend Bellman-Ford avec d_k(v) = poids minimum d'un chemin de r à v utilisant au plus k arêtes. Quelle est la récurrence donnée ?`,
opts:[`d_{k+1}(v) = min sur les arcs (u,v) de [ d_k(u) + w(u,v) ]`,`d_{k+1}(v) = d_k(v) + 1`,`d_{k+1}(v) = max sur (u,v) de [ d_k(u) + w(u,v) ]`,`d_{k+1}(v) = w(r, v)`],
ans:0,
exp:`<div class="why">Diapo Bellman-Ford du cours DP : « d_{k+1}(v) = <b>min_{(u,v)∈E} d_k(u) + w(u,v)</b> » — pour atteindre v en ≤ k+1 arêtes, on arrive par un prédécesseur u atteint en ≤ k arêtes.</div>
<div class="trap-note">Bellman-Ford apparaît dans DEUX chapitres (PCC et DP) : c'est un signal fort sur son importance à l'examen.</div>`},

{id:"D37", topic:"Principe & mémoïsation", type:"qcm", diff:3,
q:`La preuve de cette récurrence repose sur une remarque du cours : « un sous-chemin d'un plus court chemin est aussi un plus court chemin ». Comment s'appelle cette propriété ?`,
opts:[`La sous-structure optimale`,`La mémoïsation`,`L'inégalité triangulaire`,`Le principe glouton`],
ans:0,
exp:`<div class="why">Cours : « Remarque : c'est une propriété de <b>sous-structure optimale</b> ». C'est elle qui autorise à construire l'optimum global à partir d'optima de sous-problèmes — le fondement de toute programmation dynamique.</div>
<ul><li>Argument de la preuve : si le préfixe r→u du chemin optimal n'était pas optimal, on le remplacerait par mieux et on contredirait la minimalité du chemin entier.</li></ul>`},

{id:"D38", topic:"Principe & mémoïsation", type:"qcm", diff:2,
q:`Le cours de DP annonce « 3 exemples d'applications ». Lesquels ?`,
opts:[`Sac à dos · Bellman-Ford (plus courts chemins) · sous-suite croissante maximale`,`Tri rapide · recherche dichotomique · hachage`,`Kruskal · Prim · Dijkstra`,`Pile · file · arbre binaire`],
ans:0,
exp:`<div class="why">Diapo du cours : « Nous allons voir 3 exemples d'applications : <b>Sac à dos</b> ; <b>Bellman-Ford</b> pour trouver des plus courts chemins dans un graphe ; trouver une <b>sous-suite croissante maximale</b> dans un tableau ». Le TP 10 ajoute : triangle de Pascal, rendu de monnaie optimal, escalier.</div>`},

{id:"D39", topic:"Triangle de Pascal", type:"qcm", diff:2,
q:`TD 9 / TP 10 — la récurrence des coefficients binomiaux est :`,
opts:[`C(n,k) = C(n−1, k−1) + C(n−1, k) pour 0 < k < n, avec C(n,0) = C(n,n) = 1`,`C(n,k) = C(n−1, k) × C(n, k−1)`,`C(n,k) = C(n−2, k−2) + 2`,`C(n,k) = n × k`],
ans:0,
exp:`<div class="why">Propriété rappelée par le TD 9 : « C(n,k) = C(n−1,k−1) + C(n−1,k) pour 0 < k < n ; C(n,n) = 1 et C(n,0) = 1 ». Chaque case du triangle = somme des deux cases au-dessus.</div>`},

{id:"D40", topic:"Triangle de Pascal", type:"fill", diff:2,
q:`TP 10 — en complétant le triangle de Pascal jusqu'à la ligne 5 (1, 5, 10, 10, 5, 1), que vaut <b>C(5, 2)</b> ?`,
accept:["10","dix"], placeholder:"un nombre", ans:"10",
exp:`<div class="why">Ligne 5 : 1, 5, <b>10</b>, 10, 5, 1 → C(5,2) = <b>10</b> (et C(5,3) = 10 aussi, par symétrie).</div>`},

{id:"D41", topic:"Triangle de Pascal", type:"qcm", diff:3,
q:`TP 10, question d'observation : quelles cases sont <b>nécessaires</b> pour calculer C(6, 3), et que vaut-il ?`,
opts:[`C(5,2) et C(5,3) → C(6,3) = 10 + 10 = 20`,`C(6,2) et C(6,4) → 30`,`C(4,2) et C(4,3) → 10`,`Toute la ligne 6`],
ans:0,
exp:`<div class="why">La récurrence ne regarde que la ligne du dessus : C(6,3) = C(5,2) + C(5,3) = 10 + 10 = <b>20</b>.</div>
<div class="trap-note">« Quelles cases sont nécessaires ? » prépare l'idée DP : pour UNE case il en faut 2 ; pour tout calculer sans redondance, on remplit ligne par ligne (et on peut même ne garder qu'une ligne en mémoire).</div>`},

{id:"D42", topic:"Triangle de Pascal", type:"qcm", diff:3,
q:`TD 9, questions 1.1/1.2 : que dire des complexités du calcul de C(n,k) en récursif naïf vs en programmation dynamique ?`,
opts:[`Le récursif naïf recalcule les mêmes coefficients un nombre exponentiel de fois ; la DP remplit un tableau (le triangle) en environ n×k opérations`,`Les deux sont linéaires`,`Le récursif est plus rapide car il évite le tableau`,`La DP est exponentielle à cause du tableau`],
ans:0,
exp:`<div class="why">Comme pour Fibonacci : l'arbre d'appels de C(n,k) naïf re-développe les mêmes sous-coefficients en double exponentiel (questions du TP : « Pourquoi la méthode récursive recalcule-t-elle plusieurs fois les mêmes valeurs ? »). La version DP remplit le triangle case par case — chaque case en temps constant → polynomial (≈ n×k cases).</div>
<div class="trap-note">Schéma de réponse réutilisable pour TOUTE question « récursif vs DP » : ① montrer un sous-problème recalculé deux fois ; ② compter les cases du tableau DP ; ③ conclure exponentiel → polynomial.</div>`},
];
Q.forEach(q=>{q.ch=5; window.QUESTIONS.push(q);});
})();
