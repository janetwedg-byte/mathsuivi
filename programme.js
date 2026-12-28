// =====================================================
// PROGRAMME DE MATHÉMATIQUES ET EXERCICES
// Pour ajouter un exercice : copiez un bloc { ... },
// collez-le dans la liste [ ] du bon chapitre, puis
// changez l'énoncé, les réponses, les indices et la correction.
// Un chapitre avec une liste vide [] s'affiche quand même,
// avec le message « exercices bientôt disponibles ».
// La liste « erreurs » (facultative) associe une mauvaise réponse
// fréquente à un type d'erreur défini dans typesErreurs.
// « reformulation » (facultative) : la question dite plus simplement,
// montrée quand l'élève clique sur « Je ne comprends pas la question ».
// Elle ne doit jamais donner la réponse.
// =====================================================

// =====================================================
// TYPES D'ERREURS
// Chaque type a un nom, une règle à rappeler et une astuce.
// Les exercices y renvoient grâce au mot-clé (ex. "table").
// =====================================================

const typesErreurs = {
  "table": {
    nom: "Erreur de table de multiplication",
    regle: "Il faut connaître les tables par cœur : un seul résultat faux fausse tout le calcul.",
    astuce: "Pour la table de 9 : le chiffre des dizaines est 1 de moins que le nombre (9 × 7 → 6…) et les deux chiffres font 9 ensemble (6 + 3 = 9), donc 63. Pour 8 × 7, pense à « 5, 6, 7, 8 » : 56 = 7 × 8."
  },
  "operation": {
    nom: "Confusion d'opération",
    regle: "Lis bien le signe : + veut dire ajouter, − enlever, × multiplier, ÷ partager.",
    astuce: "Avant de calculer, entoure le signe de l'opération et dis-le à voix basse : « fois », « plus »…"
  },
  "retenue": {
    nom: "Oubli de la retenue",
    regle: "Quand un produit dépasse 9, on écrit les unités et on garde les dizaines en retenue pour la colonne suivante.",
    astuce: "Écris la retenue en petit au-dessus de la colonne suivante, et barre-la quand tu l'as ajoutée."
  },
  "virgule": {
    nom: "Erreur de position de la virgule",
    regle: "Dans un produit de décimaux, le résultat a autant de chiffres après la virgule que les deux nombres réunis.",
    astuce: "Calcule sans les virgules (3 × 2 = 6), compte les chiffres après la virgule (1 + 1 = 2), puis place la virgule : 0,06. Vérifie l'ordre de grandeur : 0,3 × 0,2 est plus petit que 0,3."
  },
  "zero": {
    nom: "Erreur de multiplication par 10, 100, 1000",
    regle: "Multiplier par 10 fait gagner un rang à chaque chiffre : les unités deviennent des dizaines.",
    astuce: "Pour un nombre entier, × 10 revient à écrire un 0 à droite : 24 × 10 = 240."
  },
  "priorite": {
    nom: "Erreur de priorité des opérations",
    regle: "Sans parenthèses, on fait d'abord les multiplications et les divisions, puis les additions et les soustractions.",
    astuce: "Souligne la multiplication et calcule-la en premier, comme si elle était entre parenthèses : 7 + (3 × 5)."
  },
  "signe": {
    nom: "Erreur de signe",
    regle: "Addition : avec des signes contraires, on soustrait les distances à zéro et on garde le signe de la plus grande. Multiplication : deux signes identiques donnent +, deux signes contraires donnent −.",
    astuce: "Pense à l'argent : tu dois 7 F (−7) et tu reçois 3 F (+3), il te reste une dette de 4 F, donc −4. Pour la multiplication : « l'ennemi de mon ennemi est mon ami », donc (−) × (−) = (+)."
  },
  "soustraction": {
    nom: "Erreur de retenue dans la soustraction",
    regle: "Quand le chiffre du haut est plus petit que celui du bas, on ajoute 10 en haut et on ajoute 1 au chiffre du bas de la colonne suivante.",
    astuce: "On ne fait jamais « le plus grand moins le plus petit » dans une colonne. Vérifie toujours par une addition : 375 + 128 doit redonner 503."
  },
  "fraction": {
    nom: "Erreur dans les fractions",
    regle: "Pour additionner deux fractions, on les met au même dénominateur, puis on ajoute seulement les numérateurs. On n'additionne jamais les dénominateurs.",
    astuce: "Pense à un gâteau : une moitié plus une moitié fait un gâteau entier (1/2 + 1/2 = 1), pas 2/4."
  },
  "equation": {
    nom: "Erreur dans la résolution d'une équation",
    regle: "On fait toujours la même opération des deux côtés du signe = : on enlève 3 des deux côtés, puis on divise les deux côtés par 2.",
    astuce: "Imagine une balance en équilibre : ce que tu fais d'un côté, fais-le aussi de l'autre. Vérifie ensuite en remplaçant x par ta réponse."
  },
  "puissance": {
    nom: "Confusion entre carré et double",
    regle: "a² veut dire a × a, et non a × 2. Et (a + b)² n'est pas égal à a² + b².",
    astuce: "3² = 3 × 3 = 9 : un carré de 3 cases de côté contient 9 cases, pas 6."
  },
  "pourcentage": {
    nom: "Erreur de pourcentage",
    regle: "Un pourcentage est une fraction de 100 : 20 % de 50, c'est 50 × 20 ÷ 100 = 10. Augmenter de 20 %, c'est ajouter ces 10.",
    astuce: "10 %, c'est diviser par 10 ; 20 %, c'est le double de 10 %. Pour 50 F : 10 % = 5 F, donc 20 % = 10 F."
  },
  "priorite_gauche": {
    nom: "Ordre de calcul entre opérations de même niveau",
    regle: "Quand il n'y a que des multiplications et des divisions (ou que des additions et des soustractions), on calcule de gauche à droite.",
    astuce: "Lis le calcul comme une phrase : 36 ÷ 4 × 3, c'est d'abord 36 ÷ 4 = 9, puis 9 × 3 = 27."
  },
  "zero_quotient": {
    nom: "Oubli d'un zéro dans le quotient",
    regle: "Dans une division posée, chaque fois qu'on abaisse un chiffre et que le diviseur n'y « entre » pas, on écrit 0 au quotient.",
    astuce: "Vérifie l'ordre de grandeur : 1 245 ÷ 12, c'est environ 1 200 ÷ 12 = 100, donc le quotient a 3 chiffres."
  },
  "division_decimale": {
    nom: "Erreur de division avec des décimaux",
    regle: "Pour diviser par un décimal, on multiplie le dividende et le diviseur par 10, 100… pour rendre le diviseur entier : le quotient ne change pas.",
    astuce: "27 ÷ 13,5 = 270 ÷ 135 = 2. Vérifie toujours par une multiplication : 13,5 × 2 = 27."
  },
  "distributivite": {
    nom: "Oubli de la distributivité",
    regle: "k × (a + b) = k × a + k × b : le nombre devant la parenthèse multiplie chaque terme.",
    astuce: "8 timbres et 8 enveloppes, c'est 8 lots de « 1 timbre + 1 enveloppe » : 8 × (300 + 25)."
  },
  "lecture": {
    nom: "Mauvaise lecture de l'énoncé",
    regle: "Avant de calculer, repère toutes les données de l'énoncé et ce qu'on te demande exactement.",
    astuce: "Souligne les nombres et entoure la question. « Deux billets de 5 000 F », c'est 10 000 F ; « cartons complets », c'est un nombre entier."
  },
  "cours": {
    nom: "Notion du cours non maîtrisée",
    regle: "Cette question demande une définition ou une propriété du cours : elle se sait par cœur, elle ne se devine pas.",
    astuce: "Fais une petite fiche par leçon (définitions, propriétés, un exemple) et récite-la à quelqu'un. Si tu ne sais pas, dis-le plutôt que de deviner."
  },
  "notation": {
    nom: "Confusion entre ∈ et ⊂",
    regle: "∈ (appartient) relie un point à un ensemble : A ∈ (d). ⊂ (est inclus) relie deux ensembles de points : [AB] ⊂ (d).",
    astuce: "Un point est un « élément » : on utilise ∈. Un segment, une droite ou une demi-droite sont des « ensembles de points » : on utilise ⊂."
  },
  "geometrie": {
    nom: "Réponse incohérente avec la figure",
    regle: "Une réponse doit toujours être possible sur la figure : une partie d'un segment est plus courte que le segment ; une droite et une demi-droite sont illimitées, on ne peut pas les mesurer.",
    astuce: "Fais une figure à main levée avec les longueurs, puis vérifie que ta réponse « tient » sur le dessin."
  },
  "fraction_division": {
    nom: "Erreur de division de fractions",
    regle: "Diviser par une fraction revient à multiplier par son inverse : a/b ÷ c/d = a/b × d/c.",
    astuce: "On garde la première fraction, on change ÷ en ×, et on retourne la seconde."
  },
  "fraction_quantite": {
    nom: "Fraction prise sur la mauvaise quantité",
    regle: "« Le quart de ce qui reste » se calcule sur le reste, pas sur le tout : on multiplie la fraction par le reste.",
    astuce: "Dessine le plat : colorie ce qui est mangé, puis partage seulement la partie qui reste."
  },
  "puissance_exposant": {
    nom: "Erreur sur les exposants",
    regle: "10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ (on additionne), 10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ (on soustrait), (10ᵐ)ⁿ = 10ᵐˣⁿ (on multiplie). Un exposant négatif donne l'inverse : a⁻ⁿ = 1/aⁿ. On n'additionne pas des puissances en ajoutant les exposants.",
    astuce: "Écris en entier : 10² × 10³ = (10 × 10) × (10 × 10 × 10) : on compte 5 facteurs, donc 10⁵."
  },
  "racine": {
    nom: "Erreur sur les racines carrées",
    regle: "√(a × b) = √a × √b, mais √(a + b) n'est pas égal à √a + √b. Pour simplifier, on cherche le plus grand carré parfait dans le nombre.",
    astuce: "√50 = √(25 × 2) = 5√2. Connais par cœur les carrés : 4, 9, 16, 25, 36, 49, 64, 81, 100."
  },
  "valeur_absolue": {
    nom: "Erreur sur la valeur absolue",
    regle: "La valeur absolue d'un nombre est sa distance à zéro : elle est toujours positive ou nulle. |−7| = 7 et |7| = 7.",
    astuce: "Pense à une distance : qu'on parte à gauche ou à droite de Ouagadougou, la distance en km n'est jamais négative."
  },
  "signe_tableau": {
    nom: "Erreur dans le tableau de signes",
    regle: "ax + b a le signe de a à droite de la racine −b/a, et le signe contraire à gauche.",
    astuce: "Remplace x par une valeur simple de chaque côté de la racine (par exemple 0 et 10) et regarde le signe du résultat."
  },
  "droite": {
    nom: "Erreur sur le coefficient directeur",
    regle: "Le coefficient directeur de la droite (AB) est a = (yB − yA) ÷ (xB − xA) : la différence des ordonnées divisée par la différence des abscisses.",
    astuce: "« Ce qui monte » divisé par « ce qui avance » : de A à B, on monte de 6 et on avance de 2, donc a = 3."
  },
  "angle_inscrit": {
    nom: "Confusion entre angle inscrit et angle au centre",
    regle: "Un angle inscrit mesure la moitié de l'angle au centre qui intercepte le même arc.",
    astuce: "L'angle au centre a son sommet au centre O : il est le plus grand. L'angle inscrit a son sommet sur le cercle : il est deux fois plus petit."
  },
  "complexe": {
    nom: "Erreur sur le module d'un nombre complexe",
    regle: "Le module de z = a + ib est |z| = √(a² + b²). Ce n'est ni a + b, ni a² + b².",
    astuce: "C'est Pythagore : le point (a ; b) est à la distance √(a² + b²) de l'origine. Pour 3 + 4i : √(9 + 16) = 5."
  },
  "denombrement": {
    nom: "Confusion entre combinaisons et arrangements",
    regle: "Si l'ordre ne compte pas (choisir un groupe), on utilise les combinaisons. Si l'ordre compte (un classement, des postes différents), on utilise les arrangements.",
    astuce: "Demande-toi : « Si j'échange deux personnes, est-ce un résultat différent ? » Si non, l'ordre ne compte pas : 5 × 4 ÷ 2 = 10."
  },
  "simplification": {
    nom: "Résultat non simplifié",
    regle: "Un résultat se donne sous sa forme la plus simple : fraction irréductible, racine simplifiée.",
    astuce: "Divise le numérateur et le dénominateur par leur plus grand diviseur commun : 18/30 = 3/5."
  },
  "rang": {
    nom: "Erreur de rang (valeur de position)",
    regle: "Chaque chiffre a une valeur qui dépend de sa place : unités, dizaines, centaines… ; après la virgule, dixièmes, centièmes, millièmes.",
    astuce: "Écris le nombre dans un tableau de numération, une colonne par rang, et lis le chiffre dans la bonne colonne."
  },
  "chiffre_nombre": {
    nom: "Confusion entre chiffre et nombre",
    regle: "Le chiffre des centaines est un seul chiffre ; le nombre de centaines compte tous les paquets de 100.",
    astuce: "Dans 5 836, le chiffre des centaines est 8, mais il y a 58 centaines : cache les deux derniers chiffres pour lire le nombre de centaines."
  },
  "partie_decimale": {
    nom: "Erreur de comparaison des décimaux",
    regle: "On compare d'abord les parties entières, puis les dixièmes, puis les centièmes… Un nombre n'est pas plus grand parce qu'il a plus de chiffres.",
    astuce: "Complète avec des zéros pour avoir autant de chiffres après la virgule : 4,5 = 4,500 et 4,45 = 4,450."
  },
  "arrondi": {
    nom: "Erreur d'arrondi",
    regle: "Pour arrondir, on regarde le chiffre juste après le rang voulu : 5 ou plus, on arrondit au-dessus ; moins de 5, on garde.",
    astuce: "Souligne le rang demandé, puis regarde le chiffre suivant : c'est lui qui décide."
  },
  "ordre": {
    nom: "Erreur d'ordre ou de sens d'une inégalité",
    regle: "Ordre croissant : du plus petit au plus grand. Multiplier ou diviser une inégalité par un nombre négatif change son sens.",
    astuce: "Place les nombres sur une droite graduée : le plus petit est le plus à gauche."
  },
  "vocabulaire": {
    nom: "Vocabulaire mal maîtrisé",
    regle: "Chaque mot du cours a un sens précis : aigu, obtus, droit, plat ; somme, différence, produit, quotient…",
    astuce: "Fais une fiche de vocabulaire avec un dessin ou un exemple pour chaque mot."
  },
  "oubli_etape": {
    nom: "Étape oubliée",
    regle: "Le calcul ou le raisonnement s'est arrêté trop tôt, ou une donnée n'a pas été utilisée.",
    astuce: "Relis la question : as-tu utilisé toutes les données ? As-tu répondu exactement à ce qui est demandé ?"
  },
  "intersection": {
    nom: "Confusion entre intersection et réunion",
    regle: "L'intersection (∩) garde seulement les points communs ; la réunion (∪) rassemble tous les points des deux ensembles.",
    astuce: "∩ ressemble à un pont : ce qui est sous les deux. ∪ ressemble à un bol : on met tout dedans."
  },
  "angle_mesure": {
    nom: "Erreur de lecture du rapporteur",
    regle: "On lit la mesure sur la graduation qui commence à 0 sur le premier côté de l'angle.",
    astuce: "Vérifie à l'œil : un angle aigu mesure moins de 90°, un angle obtus plus de 90°."
  },
  "inversion": {
    nom: "Inversion de deux éléments",
    regle: "L'ordre compte : origine et extrémité, antécédent et image, numérateur et dénominateur…",
    astuce: "Avant de répondre, demande-toi : qui vient en premier ? Qui divise qui ?"
  },
  "intervalle": {
    nom: "Erreur sur les crochets d'un intervalle",
    regle: "Le crochet est tourné vers l'intérieur quand la borne est comprise (≤, ≥), vers l'extérieur quand elle est exclue (<, >). Du côté de l'infini, il est toujours ouvert.",
    astuce: "Traduis chaque inégalité : « ≤ » donne [ ou ], « < » donne ] ou [ tourné vers l'extérieur."
  },
  "oubli_solution": {
    nom: "Solution oubliée",
    regle: "Une équation peut avoir plusieurs solutions : x² = 16 et |x| = 5 en ont deux.",
    astuce: "Pense toujours au nombre opposé : si 4 convient, −4 convient-il aussi ?"
  },
  "vecteur": {
    nom: "Erreur sur les vecteurs",
    regle: "Les coordonnées de AB→ sont « extrémité moins origine » : (xB − xA ; yB − yA). Deux vecteurs colinéaires ont la même direction.",
    astuce: "Dessine la flèche de A vers B et vérifie le signe : si B est à droite de A, l'abscisse est positive."
  },
  "double_produit": {
    nom: "Double produit oublié",
    regle: "(a + b)² = a² + 2ab + b² : il ne faut pas oublier le terme 2ab.",
    astuce: "Vérifie avec des nombres : (3 + 1)² = 16, alors que 3² + 1² = 10. Il manque 2 × 3 × 1 = 6."
  },
  "statistique": {
    nom: "Confusion entre indicateurs statistiques",
    regle: "Moyenne, médiane, mode, effectif et fréquence sont des notions différentes : la médiane partage la série rangée en deux, le mode est la valeur la plus fréquente.",
    astuce: "Écris la définition de chaque indicateur avant de calculer, et range toujours la série pour la médiane."
  },
  "suite_formule": {
    nom: "Confusion entre suite arithmétique et géométrique",
    regle: "Arithmétique : on ajoute la raison (uₙ = u₀ + nr). Géométrique : on multiplie par la raison (vₙ = v₀ × qⁿ).",
    astuce: "Calcule les écarts entre termes, puis les quotients : celui qui est constant te dit le type de suite."
  },
  "suite_rang": {
    nom: "Erreur de rang dans une suite",
    regle: "Si le premier terme est u₀, uₙ = u₀ + nr ; si c'est u₁, uₙ = u₁ + (n − 1)r. Le nombre de termes de u₀ à uₙ est n + 1.",
    astuce: "Écris les premiers termes u₀, u₁, u₂… pour vérifier ta formule sur un petit rang."
  },
  "limite": {
    nom: "Erreur de calcul de limite",
    regle: "En l'infini, un polynôme ou un quotient se comporte comme ses termes de plus haut degré ; 1/x tend vers 0 quand x tend vers l'infini.",
    astuce: "Remplace x par un très grand nombre (1 000, 1 000 000) pour voir vers quoi tend l'expression."
  },
  "derivee": {
    nom: "Erreur de dérivation",
    regle: "(xⁿ)' = n xⁿ⁻¹ ; la dérivée d'une constante est 0 ; (u + v)' = u' + v' ; (u/v)' = (u'v − uv')/v².",
    astuce: "Vérifie chaque terme avec le tableau des dérivées usuelles avant d'assembler."
  },
  "derivee_composee": {
    nom: "Dérivée d'une composée incomplète",
    regle: "(uⁿ)' = n u' uⁿ⁻¹, (√u)' = u'/(2√u), (cos u)' = −u' sin u : il faut toujours multiplier par u'.",
    astuce: "Repère la fonction « intérieure » u, calcule u' à part, puis multiplie."
  },
  "primitive": {
    nom: "Erreur de primitive",
    regle: "Une primitive F de f vérifie F' = f : une primitive de xⁿ est xⁿ⁺¹/(n + 1). Pour une intégrale, on calcule F(b) − F(a).",
    astuce: "Vérifie toujours ta primitive en la dérivant : tu dois retrouver f."
  }
};

const programme = {
  "6e": {
    "Éléments de géométrie": [
      {
        enonce: "Complète : par deux points distincts A et B, il passe … droite.",
        reformulation: "On a deux points différents, A et B. Combien de droites différentes peut-on tracer qui passent par A et par B en même temps ? Écris ce nombre en lettres.",
        aide: "Réponds par un mot ou un nombre.",
        reponses: ["une", "1", "uneseule", "uneetuneseule"],
        erreurs: [
          { reponse: "deux", type: "cours" },
          { reponse: "2", type: "cours" },
          { reponse: "plusieurs", type: "cours" }
        ],
        indices: [
          "Rappel : c'est une propriété du cours sur les droites.",
          "Méthode : trace deux points et essaie de faire passer deux droites différentes.",
          "Étape intermédiaire : peux-tu en tracer une deuxième ?"
        ],
        correction: "Par deux points distincts, il passe une et une seule droite."
      },
      {
        enonce: "Complète : deux droites sécantes ont … point commun.",
        reformulation: "Deux droites « sécantes » sont deux droites qui se croisent. À combien d'endroits se croisent-elles ? Écris le mot qui manque.",
        aide: "Réponds par un mot ou un nombre.",
        reponses: ["un", "1", "unseul"],
        erreurs: [
          { reponse: "deux", type: "cours" },
          { reponse: "2", type: "cours" },
          { reponse: "aucun", type: "cours" },
          { reponse: "0", type: "cours" }
        ],
        indices: [
          "Rappel : « sécantes » veut dire qui se coupent.",
          "Méthode : trace deux droites qui se coupent.",
          "Étape intermédiaire : en combien d'endroits se croisent-elles ?"
        ],
        correction: "Deux droites sécantes ont un seul point commun : leur point d'intersection."
      },
      {
        enonce: "Vrai ou faux : on peut mesurer la longueur de la demi-droite [AB).",
        reformulation: "Une demi-droite commence en A et ne s'arrête jamais de l'autre côté. Peut-on trouver sa longueur avec une règle ? Réponds vrai ou faux.",
        aide: "Réponds par vrai ou faux.",
        reponses: ["faux"],
        erreurs: [
          { reponse: "vrai", type: "geometrie" }
        ],
        indices: [
          "Rappel : une demi-droite a une origine mais pas de fin.",
          "Méthode : jusqu'où va la demi-droite [AB) ?",
          "Étape intermédiaire : peut-on mesurer quelque chose qui ne s'arrête pas ?"
        ],
        correction: "C'est faux : une demi-droite est illimitée. On ne mesure que la longueur d'un segment, comme [AB]."
      },
      {
        enonce: "Vrai ou faux : pour dire que le point A est sur la droite (d), on écrit A ⊂ (d).",
        reformulation: "Pour un point qui est sur une droite, utilise-t-on le symbole ⊂ ? Ou bien un autre symbole ? Réponds vrai ou faux.",
        aide: "Réponds par vrai ou faux.",
        reponses: ["faux"],
        erreurs: [
          { reponse: "vrai", type: "notation" }
        ],
        indices: [
          "Rappel : A est un point, (d) est un ensemble de points.",
          "Méthode : quel symbole relie un point à une droite ?",
          "Étape intermédiaire : ∈ ou ⊂ ?"
        ],
        correction: "C'est faux : on écrit A ∈ (d). Le symbole ⊂ s'utilise entre deux ensembles, par exemple [AB] ⊂ (d)."
      },
      {
        enonce: "Sur une droite, A, B, C et D sont placés dans cet ordre avec AB = 3 cm, BC = 2 cm et CD = 4 cm. Combien mesure AD, en cm ?",
        reformulation: "Quatre points sont alignés dans l'ordre A, B, C, D. On connaît les trois petits morceaux AB, BC et CD. On veut la longueur totale, de A jusqu'à D.",
        reponses: ["9"],
        indices: [
          "Rappel : fais la figure.",
          "Méthode : AD = AB + BC + CD.",
          "Étape intermédiaire : 3 + 2 + 4."
        ],
        correction: "AD = 3 + 2 + 4 = 9 cm."
      },
      {
        enonce: "Sur un segment [AB] de 6 cm, on place le point M tel que AM = 3,5 cm. Calcule BM, en cm.",
        reformulation: "Le segment [AB] mesure 6 cm. M est sur ce segment, à 3,5 cm de A. Combien reste-t-il de M jusqu'à B ?",
        reponses: ["2.5"],
        erreurs: [
          { reponse: "9.5", type: "geometrie" }
        ],
        indices: [
          "Rappel : M est sur le segment [AB].",
          "Méthode : AM + MB = AB.",
          "Étape intermédiaire : 6 − 3,5."
        ],
        correction: "M ∈ [AB], donc BM = AB − AM = 6 − 3,5 = 2,5 cm."
      },
      {
        enonce: "FG = 6 cm et H est le milieu du segment [FG]. Combien mesure FH, en cm ?",
        reformulation: "Le segment [FG] mesure 6 cm. H est au milieu, donc il coupe [FG] en deux morceaux égaux. Combien mesure un morceau ?",
        reponses: ["3"],
        erreurs: [
          { reponse: "6", type: "cours" },
          { reponse: "12", type: "cours" }
        ],
        indices: [
          "Rappel : le milieu partage le segment en deux longueurs égales.",
          "Méthode : FH = FG ÷ 2.",
          "Étape intermédiaire : 6 ÷ 2."
        ],
        correction: "H est le milieu de [FG], donc FH = FG ÷ 2 = 3 cm."
      }
    ],
    "Numération": [],
    "Opérations": [
      {
        enonce: "Calcule : 8 × 7",
        reformulation: "Combien font 8 fois 7 ?",
        reponses: ["56"],
        erreurs: [
          { reponse: "54", type: "table" },
          { reponse: "48", type: "table" },
          { reponse: "63", type: "table" },
          { reponse: "64", type: "table" },
          { reponse: "15", type: "operation" },
          { reponse: "1", type: "operation" }
        ],
        indices: [
          "Rappel : 8 × 7, c'est 7 + 7 + 7 + 7 + 7 + 7 + 7 + 7.",
          "Méthode : pars d'un résultat que tu connais, par exemple 8 × 5 = 40.",
          "Étape intermédiaire : 40 + 8 + 8 = ?"
        ],
        correction: "8 × 7 = 56."
      },
      {
        enonce: "Calcule : 27 × 4",
        reformulation: "Combien font 27 fois 4 ? Tu peux faire 20 × 4, puis 7 × 4, et additionner.",
        reponses: ["108"],
        erreurs: [
          { reponse: "88", type: "retenue" },
          { reponse: "31", type: "operation" },
          { reponse: "23", type: "operation" }
        ],
        indices: [
          "Rappel : on multiplie d'abord les unités, puis les dizaines.",
          "Méthode : 7 × 4 = 28 : on écrit 8 et on retient 2.",
          "Étape intermédiaire : 2 × 4 = 8, plus la retenue 2."
        ],
        correction: "7 × 4 = 28 (on écrit 8, on retient 2), puis 2 × 4 = 8, plus 2 = 10 : le résultat est 108."
      },
      {
        enonce: "Calcule : 0,3 × 0,2",
        reformulation: "Multiplie d'abord 3 par 2. Puis compte combien de chiffres il y a après la virgule dans les deux nombres de départ.",
        reponses: ["0.06"],
        erreurs: [
          { reponse: "0.6", type: "virgule" },
          { reponse: "6", type: "virgule" },
          { reponse: "0.006", type: "virgule" },
          { reponse: "0.5", type: "operation" }
        ],
        indices: [
          "Rappel : calcule d'abord sans les virgules.",
          "Méthode : 3 × 2 = 6, puis compte les chiffres après la virgule dans 0,3 et 0,2.",
          "Étape intermédiaire : il y a 2 chiffres après la virgule en tout."
        ],
        correction: "3 × 2 = 6, et il faut 2 chiffres après la virgule : 0,06."
      },
      {
        enonce: "Calcule : 24 × 10",
        reformulation: "Combien font 24 fois 10 ?",
        reponses: ["240"],
        erreurs: [
          { reponse: "24", type: "zero" },
          { reponse: "2.4", type: "zero" },
          { reponse: "2400", type: "zero" },
          { reponse: "34", type: "operation" }
        ],
        indices: [
          "Rappel : multiplier par 10, c'est prendre 10 fois le nombre.",
          "Méthode : chaque chiffre gagne un rang : les unités deviennent des dizaines.",
          "Étape intermédiaire : 4 unités deviennent 4 dizaines."
        ],
        correction: "24 × 10 = 240."
      },
      {
        enonce: "Calcule : 7 + 3 × 5",
        reformulation: "Calcule 7 + 3 × 5. Attention : la multiplication se fait avant l'addition.",
        reponses: ["22"],
        erreurs: [
          { reponse: "50", type: "priorite" }
        ],
        indices: [
          "Rappel : la multiplication se fait avant l'addition.",
          "Méthode : calcule d'abord 3 × 5.",
          "Étape intermédiaire : 3 × 5 = 15. Il reste 7 + 15."
        ],
        correction: "3 × 5 = 15, puis 7 + 15 = 22."
      },
      {
        enonce: "Calcule : A = 18 + 6 × (9 − 4)",
        reformulation: "Calcule A. Commence par la parenthèse, puis la multiplication, puis l'addition.",
        reponses: ["48"],
        erreurs: [
          { reponse: "120", type: "priorite" },
          { reponse: "68", type: "priorite" }
        ],
        indices: [
          "Rappel : on calcule d'abord ce qui est entre parenthèses.",
          "Méthode : parenthèses, puis multiplication, puis addition.",
          "Étape intermédiaire : 9 − 4 = 5, puis 6 × 5 = 30."
        ],
        correction: "9 − 4 = 5 ; 6 × 5 = 30 ; 18 + 30 = 48."
      },
      {
        enonce: "Calcule : B = 56 ÷ 8 − 3 × 2 + 1",
        reformulation: "Calcule B. Fais d'abord la division et la multiplication, puis les additions et soustractions de gauche à droite.",
        reponses: ["2"],
        erreurs: [
          { reponse: "9", type: "priorite" },
          { reponse: "0", type: "priorite" }
        ],
        indices: [
          "Rappel : divisions et multiplications d'abord.",
          "Méthode : calcule 56 ÷ 8 et 3 × 2, puis fais les additions et soustractions de gauche à droite.",
          "Étape intermédiaire : 7 − 6 + 1."
        ],
        correction: "56 ÷ 8 = 7 et 3 × 2 = 6 ; puis 7 − 6 + 1 = 2."
      },
      {
        enonce: "Calcule : D = 36 ÷ 4 × 3",
        reformulation: "Calcule D. Il n'y a qu'une division et une multiplication : fais-les dans l'ordre, de gauche à droite.",
        reponses: ["27"],
        erreurs: [
          { reponse: "3", type: "priorite_gauche" }
        ],
        indices: [
          "Rappel : ÷ et × ont la même priorité.",
          "Méthode : on calcule de gauche à droite.",
          "Étape intermédiaire : 36 ÷ 4 = 9."
        ],
        correction: "36 ÷ 4 = 9, puis 9 × 3 = 27."
      },
      {
        enonce: "Calcule : C = 4,5 × 2 + 3,75",
        reformulation: "Calcule C. Fais d'abord la multiplication 4,5 × 2, puis ajoute 3,75.",
        reponses: ["12.75"],
        erreurs: [
          { reponse: "11.85", type: "virgule" },
          { reponse: "25.875", type: "priorite" }
        ],
        indices: [
          "Rappel : la multiplication se fait avant l'addition.",
          "Méthode : 4,5 × 2, c'est le double de 4,5.",
          "Étape intermédiaire : 4,5 × 2 = 9."
        ],
        correction: "4,5 × 2 = 9, puis 9 + 3,75 = 12,75."
      },
      {
        enonce: "Vrai ou faux : 3 + 4 × 2 = 14.",
        reformulation: "Calcule 3 + 4 × 2 en respectant les priorités. Trouves-tu 14 ? Réponds vrai ou faux.",
        aide: "Réponds par vrai ou faux.",
        reponses: ["faux"],
        erreurs: [
          { reponse: "vrai", type: "priorite" }
        ],
        indices: [
          "Rappel : quelle opération se fait en premier ?",
          "Méthode : calcule d'abord 4 × 2.",
          "Étape intermédiaire : 4 × 2 = 8, puis 3 + 8."
        ],
        correction: "C'est faux : 3 + 4 × 2 = 3 + 8 = 11."
      },
      {
        enonce: "Complète : l'élément neutre de la multiplication est …",
        reformulation: "Quel nombre, multiplié par n'importe quel nombre, ne le change pas ? Écris ce nombre.",
        aide: "Réponds par un nombre.",
        reponses: ["1", "un"],
        erreurs: [
          { reponse: "0", type: "cours" },
          { reponse: "zero", type: "cours" }
        ],
        indices: [
          "Rappel : un élément neutre ne change pas le nombre.",
          "Méthode : par quel nombre multiplier 7 pour obtenir encore 7 ?",
          "Étape intermédiaire : 7 × ? = 7."
        ],
        correction: "1, car a × 1 = a pour tout nombre a."
      },
      {
        enonce: "Pose la division euclidienne de 1 245 par 12. Quel est le quotient ?",
        reformulation: "On partage 1 245 en paquets de 12. Combien de paquets complets obtient-on ? C'est le quotient.",
        reponses: ["103"],
        erreurs: [
          { reponse: "13", type: "zero_quotient" }
        ],
        indices: [
          "Rappel : dividende = diviseur × quotient + reste.",
          "Méthode : en 12, combien de fois 12 ? Puis abaisse le chiffre suivant.",
          "Étape intermédiaire : 12 entre 1 fois dans 12 ; dans 4, il n'entre pas : on écrit 0."
        ],
        correction: "1 245 = 12 × 103 + 9 : le quotient est 103 et le reste 9."
      },
      {
        enonce: "Complète : 27 ÷ … = 13,5",
        reformulation: "Par quel nombre faut-il diviser 27 pour obtenir 13,5 ?",
        reponses: ["2"],
        erreurs: [
          { reponse: "0.5", type: "division_decimale" }
        ],
        indices: [
          "Rappel : la division et la multiplication sont des opérations inverses.",
          "Méthode : cherche le nombre qui, multiplié par 13,5, donne 27.",
          "Étape intermédiaire : 13,5 + 13,5 = ?"
        ],
        correction: "27 ÷ 2 = 13,5 car 13,5 × 2 = 27."
      },
      {
        enonce: "Complète : (… − 3) × 25 = 100",
        reformulation: "Il manque un nombre. Quand on lui enlève 3, puis qu'on multiplie par 25, on trouve 100. Commence par chercher combien de fois 25 donne 100.",
        reponses: ["7"],
        erreurs: [
          { reponse: "1", type: "operation" },
          { reponse: "4", type: "operation" }
        ],
        indices: [
          "Rappel : on « remonte » le calcul avec les opérations inverses.",
          "Méthode : quel nombre multiplié par 25 donne 100 ?",
          "Étape intermédiaire : la parenthèse vaut 4, donc … − 3 = 4."
        ],
        correction: "100 ÷ 25 = 4, et 4 + 3 = 7 : (7 − 3) × 25 = 100."
      },
      {
        enonce: "Au marché de Gaoua, Mariam achète 4 kg de riz à 550 F le kilogramme, 3 boîtes de tomate à 175 F la boîte et 2,5 L d'huile à 1 200 F le litre. Combien dépense-t-elle en tout, en F ?",
        reformulation: "Mariam fait trois achats : du riz, de la tomate et de l'huile. Calcule le prix de chaque achat, puis additionne les trois prix.",
        reponses: ["5725"],
        erreurs: [
          { reponse: "3925", type: "lecture" }
        ],
        indices: [
          "Rappel : prix total = quantité × prix d'une unité.",
          "Méthode : calcule chaque achat, puis additionne : 4 × 550 + 3 × 175 + 2,5 × 1 200.",
          "Étape intermédiaire : 2 200 + 525 + 3 000."
        ],
        correction: "4 × 550 + 3 × 175 + 2,5 × 1 200 = 2 200 + 525 + 3 000 = 5 725 F."
      },
      {
        enonce: "Mariam doit payer 5 725 F. Elle donne deux billets de 5 000 F. Combien lui rend-on, en F ?",
        reformulation: "Mariam donne 10 000 F en tout. Elle doit 5 725 F. Combien d'argent doit-on lui rendre ?",
        reponses: ["4275"],
        erreurs: [
          { reponse: "725", type: "lecture" }
        ],
        indices: [
          "Rappel : la monnaie rendue = somme donnée − prix à payer.",
          "Méthode : combien font deux billets de 5 000 F ?",
          "Étape intermédiaire : 10 000 − 5 725."
        ],
        correction: "10 000 − 5 725 = 4 275 F."
      },
      {
        enonce: "Arsène achète 8 timbres à 300 F et 8 enveloppes à 25 F. Combien paie-t-il, en F ?",
        reformulation: "Arsène achète des timbres et des enveloppes. Calcule le prix des 8 timbres, puis celui des 8 enveloppes, puis additionne.",
        reponses: ["2600"],
        erreurs: [
          { reponse: "2425", type: "distributivite" }
        ],
        indices: [
          "Rappel : chaque timbre et chaque enveloppe se paie.",
          "Méthode : 8 × 300 + 8 × 25, ou 8 × (300 + 25).",
          "Étape intermédiaire : 8 × 325."
        ],
        correction: "8 × (300 + 25) = 8 × 325 = 2 600 F, ou 2 400 + 200 = 2 600 F."
      },
      {
        enonce: "Une coopérative range 1 250 mangues dans des cartons de 24. Combien de cartons complets obtient-on ?",
        reformulation: "On met 24 mangues dans chaque carton. Avec 1 250 mangues, combien de cartons peut-on remplir complètement ?",
        reponses: ["52"],
        erreurs: [
          { reponse: "52.08", type: "lecture" },
          { reponse: "53", type: "lecture" }
        ],
        indices: [
          "Rappel : « cartons complets » : on cherche un nombre entier.",
          "Méthode : fais la division euclidienne de 1 250 par 24.",
          "Étape intermédiaire : 24 × 50 = 1 200."
        ],
        correction: "1 250 = 24 × 52 + 2 : on obtient 52 cartons complets et il reste 2 mangues."
      },
      {
        enonce: "Il reste 2 mangues hors des 52 cartons de 24. Combien de mangues faut-il ajouter pour remplir un carton de plus ?",
        reformulation: "Un carton contient 24 mangues. On en a déjà 2 pour le nouveau carton. Combien en manque-t-il pour le remplir ?",
        reponses: ["22"],
        erreurs: [
          { reponse: "2", type: "lecture" },
          { reponse: "24", type: "lecture" }
        ],
        indices: [
          "Rappel : un carton contient 24 mangues.",
          "Méthode : combien manque-t-il aux 2 mangues pour faire 24 ?",
          "Étape intermédiaire : 24 − 2."
        ],
        correction: "24 − 2 = 22 mangues."
      }
    ],
    "Angles": [],
    "Comparaison": [],
    "Parallélogramme": [
      {
        enonce: "Un parallélogramme a des côtés de 6 cm et 4 cm. Quel est son périmètre, en cm ?",
        reformulation: "Le périmètre, c'est le tour de la figure. Un parallélogramme a 4 côtés : deux de 6 cm et deux de 4 cm. Additionne-les.",
        reponses: ["20"],
        indices: [
          "Rappel : dans un parallélogramme, les côtés opposés ont la même longueur.",
          "Méthode : le périmètre est la somme des quatre côtés.",
          "Étape intermédiaire : 6 + 4 + 6 + 4."
        ],
        correction: "6 + 4 + 6 + 4 = 20 cm."
      }
    ],
    "Fractions": [
      {
        enonce: "Calcule : 1/4 + 2/4",
        reformulation: "Les deux fractions ont le même bas (4). On ajoute seulement les nombres du haut et on garde le 4 en bas.",
        reponses: ["3/4", "0.75"],
        erreurs: [
          { reponse: "3/8", type: "fraction" }
        ],
        indices: [
          "Rappel : le dénominateur indique en combien de parts on partage l'unité.",
          "Méthode : quand les dénominateurs sont égaux, on ajoute les numérateurs.",
          "Étape intermédiaire : (1 + 2)/4."
        ],
        correction: "(1 + 2)/4 = 3/4."
      }
    ],
    "Médiatrice": [],
    "Nombres relatifs": [
      {
        enonce: "Calcule : (−7) + 3",
        reformulation: "Tu as une dette de 7 et tu gagnes 3. Où en es-tu ?",
        reponses: ["-4"],
        erreurs: [
          { reponse: "4", type: "signe" },
          { reponse: "-10", type: "signe" },
          { reponse: "10", type: "signe" }
        ],
        indices: [
          "Rappel : un nombre relatif a un signe et une distance à zéro.",
          "Méthode : signes contraires, on soustrait les distances à zéro et on garde le signe de la plus grande.",
          "Étape intermédiaire : 7 − 3 = 4. Quel signe faut-il mettre ?"
        ],
        correction: "7 − 3 = 4, avec le signe de −7 : le résultat est −4."
      }
    ],
    "Triangle": [],
    "Symétrie orthogonale": [],
    "Repérage": [],
    "Trapèze": [],
    "Égalités à trou": [],
    "Cercle et disque": [],
    "Proportionnalité": [],
    "Relation et fonction": [],
    "Pavé droit et cube": []
  },

  "3e": {
    "Révisions : puissances et fractions": [
      {
        enonce: "Écris sous la forme d'une seule puissance de 10 : 10⁵ × 10⁻²",
        reformulation: "On multiplie deux puissances de 10. Écris le résultat comme 10 avec un seul exposant (par exemple 10^4).",
        aide: "Écris par exemple 10^3.",
        reponses: ["10^3", "10³", "1000"],
        erreurs: [
          { reponse: "10^-10", type: "puissance_exposant" },
          { reponse: "10⁻¹⁰", type: "puissance_exposant" },
          { reponse: "10^7", type: "puissance_exposant" },
          { reponse: "10⁷", type: "puissance_exposant" }
        ],
        indices: [
          "Rappel : 10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ.",
          "Méthode : additionne les exposants 5 et −2.",
          "Étape intermédiaire : 5 + (−2) = 3."
        ],
        correction: "10⁵ × 10⁻² = 10⁵⁻² = 10³."
      },
      {
        enonce: "Écris sous la forme d'une seule puissance de 10 : 10⁶ ÷ 10⁸",
        reformulation: "On divise deux puissances de 10. Écris le résultat comme 10 avec un seul exposant (par exemple 10^4).",
        aide: "Écris par exemple 10^3.",
        reponses: ["10^-2", "10⁻²", "0.01"],
        erreurs: [
          { reponse: "10^2", type: "puissance_exposant" },
          { reponse: "10²", type: "puissance_exposant" },
          { reponse: "10^14", type: "puissance_exposant" }
        ],
        indices: [
          "Rappel : 10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ.",
          "Méthode : soustrais les exposants dans l'ordre : 6 − 8.",
          "Étape intermédiaire : 6 − 8 = −2."
        ],
        correction: "10⁶ ÷ 10⁸ = 10⁶⁻⁸ = 10⁻²."
      },
      {
        enonce: "Écris sous la forme d'une seule puissance de 10 : (10²)³",
        reformulation: "On prend 10², et on le met lui-même à la puissance 3. Écris le résultat comme 10 avec un seul exposant.",
        aide: "Écris par exemple 10^3.",
        reponses: ["10^6", "10⁶", "1000000"],
        erreurs: [
          { reponse: "10^5", type: "puissance_exposant" },
          { reponse: "10⁵", type: "puissance_exposant" }
        ],
        indices: [
          "Rappel : (10ᵐ)ⁿ = 10ᵐˣⁿ.",
          "Méthode : multiplie les exposants.",
          "Étape intermédiaire : 2 × 3."
        ],
        correction: "(10²)³ = 10²ˣ³ = 10⁶."
      },
      {
        enonce: "Vrai ou faux : 10³ + 10² = 10⁵.",
        reformulation: "Calcule 10³ (1 000) plus 10² (100). Est-ce égal à 10⁵ (100 000) ? Réponds vrai ou faux.",
        aide: "Réponds par vrai ou faux.",
        reponses: ["faux"],
        erreurs: [
          { reponse: "vrai", type: "puissance_exposant" }
        ],
        indices: [
          "Rappel : les règles des exposants concernent les produits, pas les sommes.",
          "Méthode : calcule chaque puissance.",
          "Étape intermédiaire : 1 000 + 100 = ?"
        ],
        correction: "C'est faux : 10³ + 10² = 1 000 + 100 = 1 100, alors que 10⁵ = 100 000."
      },
      {
        enonce: "Calcule et simplifie : −3/4 + (−5/6)",
        reformulation: "Additionne les deux fractions négatives. Mets-les d'abord sur le même dénominateur (le même nombre en bas). Simplifie le résultat.",
        aide: "Écris une fraction, par exemple -7/12.",
        reponses: ["-19/12"],
        erreurs: [
          { reponse: "-8/10", type: "fraction" },
          { reponse: "-4/5", type: "fraction" },
          { reponse: "-38/24", type: "simplification" }
        ],
        indices: [
          "Rappel : on met au même dénominateur avant d'additionner.",
          "Méthode : le dénominateur commun de 4 et 6 est 12.",
          "Étape intermédiaire : −9/12 + (−10/12)."
        ],
        correction: "−9/12 − 10/12 = −19/12."
      },
      {
        enonce: "Calcule et simplifie : (−2/3) × (−9/10)",
        reformulation: "Multiplie les hauts ensemble et les bas ensemble. Moins fois moins donne plus. Simplifie ensuite.",
        aide: "Écris une fraction simplifiée.",
        reponses: ["3/5", "0.6"],
        erreurs: [
          { reponse: "-3/5", type: "signe" },
          { reponse: "18/30", type: "simplification" }
        ],
        indices: [
          "Rappel : − × − = +.",
          "Méthode : multiplie les numérateurs entre eux et les dénominateurs entre eux.",
          "Étape intermédiaire : 18/30, à simplifier."
        ],
        correction: "(−2/3) × (−9/10) = 18/30 = 3/5."
      },
      {
        enonce: "Calcule et simplifie : (5/8) ÷ (−15/16)",
        reformulation: "Diviser par une fraction, c'est multiplier par la fraction retournée. Fais attention au signe, puis simplifie.",
        aide: "Écris une fraction simplifiée.",
        reponses: ["-2/3"],
        erreurs: [
          { reponse: "-75/128", type: "fraction_division" },
          { reponse: "2/3", type: "signe" }
        ],
        indices: [
          "Rappel : diviser, c'est multiplier par l'inverse.",
          "Méthode : (5/8) × (−16/15).",
          "Étape intermédiaire : −80/120, à simplifier."
        ],
        correction: "(5/8) × (−16/15) = −80/120 = −2/3."
      },
      {
        enonce: "Calcule : (−2/3)³",
        reformulation: "Multiplie −2/3 trois fois par lui-même. Fais attention au signe.",
        aide: "Écris une fraction.",
        reponses: ["-8/27"],
        erreurs: [
          { reponse: "8/27", type: "signe" },
          { reponse: "-6/9", type: "puissance" },
          { reponse: "-2/9", type: "puissance" }
        ],
        indices: [
          "Rappel : un cube, c'est le nombre multiplié 3 fois par lui-même.",
          "Méthode : (−2/3) × (−2/3) × (−2/3) ; un nombre impair de signes − donne un résultat négatif.",
          "Étape intermédiaire : 2³ = 8 et 3³ = 27."
        ],
        correction: "(−2/3)³ = −8/27."
      },
      {
        enonce: "Calcule : (1/2)⁻²",
        reformulation: "Un exposant négatif veut dire qu'on retourne la fraction. Retourne 1/2, puis mets au carré.",
        reponses: ["4"],
        erreurs: [
          { reponse: "-1/4", type: "puissance_exposant" },
          { reponse: "1/4", type: "puissance_exposant" },
          { reponse: "-4", type: "puissance_exposant" }
        ],
        indices: [
          "Rappel : a⁻ⁿ = 1/aⁿ, donc (a/b)⁻ⁿ = (b/a)ⁿ.",
          "Méthode : retourne la fraction, puis mets au carré.",
          "Étape intermédiaire : 2²."
        ],
        correction: "(1/2)⁻² = 2² = 4."
      },
      {
        enonce: "Trouve x (x ≠ 0) tel que 4/x = 10/15.",
        reformulation: "Les deux fractions doivent être égales. Simplifie d'abord 10/15, puis trouve le nombre du bas qui va avec 4 en haut.",
        reponses: ["6"],
        erreurs: [
          { reponse: "37.5", type: "equation" }
        ],
        indices: [
          "Rappel : deux fractions égales ont des produits en croix égaux.",
          "Méthode : 4 × 15 = 10 × x.",
          "Étape intermédiaire : 60 = 10x."
        ],
        correction: "4 × 15 = 10 × x, donc x = 60 ÷ 10 = 6."
      },
      {
        enonce: "Au maquis, Moussa mange 1/2 du plat et Issa 1/3. Awa mange ensuite le quart de ce qui reste. Quelle fraction du plat Awa a-t-elle mangée ?",
        reformulation: "Calcule d'abord ce que Moussa et Issa ont mangé ensemble. Puis ce qui reste du plat. Awa mange le quart de ce reste.",
        aide: "Écris une fraction.",
        reponses: ["1/24"],
        erreurs: [
          { reponse: "1/4", type: "fraction_quantite" },
          { reponse: "1/6", type: "lecture" }
        ],
        indices: [
          "Rappel : calcule d'abord ce qui reste.",
          "Méthode : 1 − (1/2 + 1/3), puis le quart de ce reste.",
          "Étape intermédiaire : il reste 1/6, et 1/4 × 1/6 = ?"
        ],
        correction: "Il reste 1 − 5/6 = 1/6 du plat ; Awa en mange 1/4 × 1/6 = 1/24."
      }
    ],
    "Nombres réels": [
      {
        enonce: "Calcule : |−7| + |3|",
        reformulation: "Enlève les signes moins à l'intérieur des barres, puis additionne les deux résultats.",
        reponses: ["10"],
        erreurs: [
          { reponse: "-4", type: "valeur_absolue" },
          { reponse: "4", type: "valeur_absolue" },
          { reponse: "-10", type: "valeur_absolue" }
        ],
        indices: [
          "Rappel : la valeur absolue est une distance à zéro.",
          "Méthode : |−7| = 7.",
          "Étape intermédiaire : 7 + 3."
        ],
        correction: "|−7| + |3| = 7 + 3 = 10."
      },
      {
        enonce: "Combien de solutions a l'équation |x| = 5 ?",
        reformulation: "Quels nombres ont une valeur absolue égale à 5 ? Combien y en a-t-il ?",
        reponses: ["2", "deux"],
        erreurs: [
          { reponse: "1", type: "valeur_absolue" },
          { reponse: "un", type: "valeur_absolue" }
        ],
        indices: [
          "Rappel : |x| = 5 veut dire « x est à la distance 5 de zéro ».",
          "Méthode : place-toi sur une droite graduée.",
          "Étape intermédiaire : à droite de 0, on trouve 5. Et à gauche ?"
        ],
        correction: "Deux solutions : x = 5 et x = −5."
      }
    ],
    "Produit d'un vecteur par un réel": [],
    "Coordonnées d'un vecteur": [],
    "Racines carrées": [
      {
        enonce: "Calcule : √36 + √64",
        reformulation: "Trouve le nombre qui, multiplié par lui-même, donne 36. Fais pareil pour 64. Puis additionne.",
        reponses: ["14"],
        indices: [
          "Rappel : √a est le nombre positif dont le carré vaut a.",
          "Méthode : calcule chaque racine séparément.",
          "Étape intermédiaire : √36 = 6. Et √64 ?"
        ],
        correction: "√36 = 6 et √64 = 8, donc 6 + 8 = 14."
      },
      {
        enonce: "Simplifie √50.",
        reformulation: "Écris 50 comme un carré parfait fois un autre nombre (25 × 2). Sors la racine du carré parfait. Écris la réponse sous la forme a√b.",
        aide: "Écris sous la forme a√b, par exemple 3√2.",
        reponses: ["5√2", "5racine2"],
        erreurs: [
          { reponse: "25√2", type: "racine" },
          { reponse: "√50", type: "simplification" },
          { reponse: "2√5", type: "racine" }
        ],
        indices: [
          "Rappel : √(a × b) = √a × √b.",
          "Méthode : cherche le plus grand carré parfait qui divise 50.",
          "Étape intermédiaire : 50 = 25 × 2."
        ],
        correction: "√50 = √(25 × 2) = √25 × √2 = 5√2."
      },
      {
        enonce: "Calcule : √(9 + 16)",
        reformulation: "Calcule d'abord ce qu'il y a dans la parenthèse, puis prends la racine carrée.",
        reponses: ["5"],
        erreurs: [
          { reponse: "7", type: "racine" }
        ],
        indices: [
          "Rappel : √(a + b) n'est pas égal à √a + √b.",
          "Méthode : calcule d'abord ce qui est sous la racine.",
          "Étape intermédiaire : 9 + 16 = 25."
        ],
        correction: "√(9 + 16) = √25 = 5 (et non 3 + 4 = 7)."
      }
    ],
    "Polynômes": [],
    "Équations et inéquations": [
      {
        enonce: "Résous l'équation : 3x − 5 = 16",
        reformulation: "Trouve le nombre x. Si on le multiplie par 3 et qu'on enlève 5, on doit trouver 16.",
        reponses: ["7"],
        indices: [
          "Rappel : résoudre une équation, c'est trouver la valeur de x qui rend l'égalité vraie.",
          "Méthode : ajoute 5 des deux côtés, puis divise par 3.",
          "Étape intermédiaire : 3x = 21."
        ],
        correction: "3x − 5 = 16, donc 3x = 21, donc x = 7."
      },
      {
        enonce: "Résous : 5x + 4 = 2x + 19",
        reformulation: "Regroupe les x d'un côté et les nombres de l'autre côté, puis trouve x.",
        reponses: ["5"],
        erreurs: [
          { reponse: "23/7", type: "equation" },
          { reponse: "3.29", type: "equation" }
        ],
        indices: [
          "Rappel : on regroupe les x d'un côté et les nombres de l'autre.",
          "Méthode : enlève 2x et 4 des deux côtés.",
          "Étape intermédiaire : 3x = 15."
        ],
        correction: "5x − 2x = 19 − 4, donc 3x = 15 et x = 5."
      },
      {
        enonce: "Pour x > 3, quel est le signe de −2x + 6 ?",
        reformulation: "Choisis un nombre plus grand que 3, par exemple 4. Calcule −2 × 4 + 6. Le résultat est-il positif ou négatif ?",
        aide: "Réponds par positif ou négatif.",
        reponses: ["negatif", "-"],
        erreurs: [
          { reponse: "positif", type: "signe_tableau" },
          { reponse: "+", type: "signe_tableau" }
        ],
        indices: [
          "Rappel : −2x + 6 s'annule pour x = 3.",
          "Méthode : remplace x par une valeur plus grande que 3, par exemple 10.",
          "Étape intermédiaire : −2 × 10 + 6 = −14."
        ],
        correction: "Le coefficient de x est −2 (négatif) : à droite de 3, −2x + 6 est négatif."
      }
    ],
    "Fractions rationnelles": [],
    "Rapport de projection": [],
    "Théorème de Pythagore": [
      {
        enonce: "ABC est rectangle en A, avec AB = 6 et AC = 8. Calcule BC.",
        reformulation: "Le triangle a un angle droit en A. BC est le grand côté, en face de l'angle droit. Utilise le théorème de Pythagore.",
        reponses: ["10"],
        indices: [
          "Rappel : dans un triangle rectangle, l'hypoténuse est le côté opposé à l'angle droit.",
          "Méthode : BC² = AB² + AC².",
          "Étape intermédiaire : BC² = 36 + 64 = 100."
        ],
        correction: "BC² = 6² + 8² = 100, donc BC = 10."
      }
    ],
    "Théorème de Thalès": [
      {
        enonce: "M est sur [AB], N est sur [AC] et (MN) // (BC). AM = 2, AB = 6 et AC = 9. Calcule AN.",
        reformulation: "(MN) est parallèle à (BC), donc les longueurs sont proportionnelles : AM/AB = AN/AC. Remplace et trouve AN.",
        reponses: ["3"],
        indices: [
          "Rappel : une parallèle à un côté du triangle découpe des longueurs proportionnelles.",
          "Méthode : écris l'égalité AM/AB = AN/AC.",
          "Étape intermédiaire : 2/6 = AN/9."
        ],
        correction: "AN = 9 × 2 ÷ 6 = 3."
      }
    ],
    "Repère orthonormé": [],
    "Droites": [
      {
        enonce: "Quel est le coefficient directeur de la droite passant par A(1 ; 2) et B(3 ; 8) ?",
        reformulation: "Le coefficient directeur, c'est la pente de la droite. Calcule (différence des y) ÷ (différence des x).",
        reponses: ["3"],
        erreurs: [
          { reponse: "1/3", type: "droite" },
          { reponse: "6", type: "droite" },
          { reponse: "2", type: "droite" }
        ],
        indices: [
          "Rappel : a = (yB − yA) ÷ (xB − xA).",
          "Méthode : calcule la différence des ordonnées, puis celle des abscisses.",
          "Étape intermédiaire : (8 − 2) ÷ (3 − 1)."
        ],
        correction: "a = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3."
      }
    ],
    "Systèmes d'équations": [],
    "Angles inscrits": [
      {
        enonce: "Dans un cercle de centre O, l'angle au centre AOB mesure 80°. Combien mesure un angle inscrit qui intercepte le même arc AB, en degrés ?",
        reformulation: "Un angle inscrit a son sommet sur le cercle. Il mesure la moitié de l'angle au centre qui intercepte le même arc.",
        reponses: ["40"],
        erreurs: [
          { reponse: "80", type: "angle_inscrit" },
          { reponse: "160", type: "angle_inscrit" }
        ],
        indices: [
          "Rappel : angle inscrit et angle au centre qui interceptent le même arc.",
          "Méthode : l'angle inscrit est la moitié de l'angle au centre.",
          "Étape intermédiaire : 80 ÷ 2."
        ],
        correction: "L'angle inscrit mesure 80 ÷ 2 = 40°."
      }
    ],
    "Trigonométrie": [],
    "Applications affines et linéaires": [],
    "Droite et cercle": [],
    "Statistiques": [],
    "Isométries": [],
    "Solides": []
  },

  "Tle A": {
    "Statistiques": [],
    "Suites numériques": [
      {
        enonce: "(uₙ) est une suite arithmétique avec u₀ = 3 et r = 4. Calcule u₁₀.",
        reformulation: "On part de u₀ = 3 et on ajoute 4 à chaque fois. Combien vaut le terme numéro 10 ?",
        reponses: ["43"],
        indices: [
          "Rappel : dans une suite arithmétique, on ajoute toujours la même raison r.",
          "Méthode : uₙ = u₀ + n × r.",
          "Étape intermédiaire : u₁₀ = 3 + 10 × 4."
        ],
        correction: "u₁₀ = 3 + 40 = 43."
      }
    ],
    "Limites": [],
    "Dérivation": [
      {
        enonce: "f(x) = 3x² − 5x. Calcule f′(2).",
        reformulation: "Calcule d'abord la dérivée f′(x), puis remplace x par 2.",
        reponses: ["7"],
        indices: [
          "Rappel : la dérivée de x² est 2x.",
          "Méthode : dérive terme à terme, puis remplace x par 2.",
          "Étape intermédiaire : f′(x) = 6x − 5."
        ],
        correction: "f′(x) = 6x − 5, donc f′(2) = 12 − 5 = 7."
      }
    ],
    "Logarithme népérien": [
      {
        enonce: "Calcule : ln(e³)",
        reformulation: "ln et e s'annulent l'un l'autre. Que reste-t-il de ln(e³) ?",
        reponses: ["3"],
        erreurs: [
          { reponse: "20.09", type: "cours" }
        ],
        indices: [
          "Rappel : ln et exp sont des fonctions réciproques.",
          "Méthode : ln(eˣ) = x.",
          "Étape intermédiaire : ici x = 3."
        ],
        correction: "ln(e³) = 3."
      }
    ],
    "Fonction exponentielle": [],
    "Équations et systèmes": [
      {
        enonce: "Résous : 3x − 7 = 2x + 5",
        reformulation: "Regroupe les x d'un côté et les nombres de l'autre côté, puis trouve x.",
        reponses: ["12"],
        erreurs: [
          { reponse: "-2", type: "equation" },
          { reponse: "2", type: "equation" }
        ],
        indices: [
          "Rappel : on regroupe les x d'un côté et les nombres de l'autre.",
          "Méthode : enlève 2x des deux côtés, puis ajoute 7.",
          "Étape intermédiaire : x − 7 = 5."
        ],
        correction: "3x − 2x = 5 + 7, donc x = 12."
      }
    ],
    "Dénombrement et probabilités": [
      {
        enonce: "Une urne contient 3 boules rouges et 2 vertes. On tire une boule. Quelle est la probabilité qu'elle soit rouge ?",
        reformulation: "Il y a 5 boules en tout, dont 3 rouges. Écris une fraction : nombre de boules rouges sur nombre total de boules.",
        reponses: ["3/5", "0.6"],
        indices: [
          "Rappel : probabilité = cas favorables ÷ cas possibles.",
          "Méthode : compte le nombre total de boules.",
          "Étape intermédiaire : 3 boules rouges sur 5 boules."
        ],
        correction: "3 cas favorables sur 5 cas possibles : 3/5."
      },
      {
        enonce: "De combien de façons peut-on choisir 2 délégués parmi 5 élèves ?",
        reformulation: "On choisit 2 élèves parmi 5, sans ordre : choisir Awa puis Issa, c'est pareil que choisir Issa puis Awa. Combien de paires différentes peut-on faire ?",
        reponses: ["10"],
        erreurs: [
          { reponse: "20", type: "denombrement" },
          { reponse: "25", type: "denombrement" }
        ],
        indices: [
          "Rappel : choisir 2 délégués : l'ordre ne compte pas.",
          "Méthode : on compte les couples possibles, puis on divise par 2 car (Ali, Awa) = (Awa, Ali).",
          "Étape intermédiaire : 5 × 4 = 20 couples ordonnés."
        ],
        correction: "C(5, 2) = (5 × 4) ÷ 2 = 10 façons."
      }
    ]
  },

  "Tle D": {
    "Suites numériques": [
      {
        enonce: "(uₙ) est une suite arithmétique avec u₀ = 3 et r = 4. Calcule u₁₀.",
        reformulation: "On part de u₀ = 3 et on ajoute 4 à chaque fois. Combien vaut le terme numéro 10 ?",
        reponses: ["43"],
        indices: [
          "Rappel : dans une suite arithmétique, on ajoute toujours la même raison r.",
          "Méthode : uₙ = u₀ + n × r.",
          "Étape intermédiaire : u₁₀ = 3 + 10 × 4."
        ],
        correction: "u₁₀ = 3 + 40 = 43."
      }
    ],
    "Statistiques": [],
    "Étude de fonctions": [
      {
        enonce: "f(x) = 3x² − 5x. Calcule f′(2).",
        reformulation: "Calcule d'abord la dérivée f′(x), puis remplace x par 2.",
        reponses: ["7"],
        indices: [
          "Rappel : la dérivée de x² est 2x.",
          "Méthode : dérive terme à terme, puis remplace x par 2.",
          "Étape intermédiaire : f′(x) = 6x − 5."
        ],
        correction: "f′(x) = 6x − 5, donc f′(2) = 12 − 5 = 7."
      }
    ],
    "Primitives et intégrales": [],
    "Logarithme, puissance et exponentielle": [
      {
        enonce: "Calcule : ln(e³)",
        reformulation: "ln et e s'annulent l'un l'autre. Que reste-t-il de ln(e³) ?",
        reponses: ["3"],
        erreurs: [
          { reponse: "20.09", type: "cours" }
        ],
        indices: [
          "Rappel : ln et exp sont des fonctions réciproques.",
          "Méthode : ln(eˣ) = x.",
          "Étape intermédiaire : ici x = 3."
        ],
        correction: "ln(e³) = 3."
      }
    ],
    "Équations différentielles": [],
    "Dénombrement et probabilités": [
      {
        enonce: "Une urne contient 3 boules rouges et 2 vertes. On tire une boule. Quelle est la probabilité qu'elle soit rouge ?",
        reformulation: "Il y a 5 boules en tout, dont 3 rouges. Écris une fraction : nombre de boules rouges sur nombre total de boules.",
        reponses: ["3/5", "0.6"],
        indices: [
          "Rappel : probabilité = cas favorables ÷ cas possibles.",
          "Méthode : compte le nombre total de boules.",
          "Étape intermédiaire : 3 boules rouges sur 5 boules."
        ],
        correction: "3 cas favorables sur 5 cas possibles : 3/5."
      },
      {
        enonce: "De combien de façons peut-on choisir 2 délégués parmi 5 élèves ?",
        reformulation: "On choisit 2 élèves parmi 5, sans ordre : choisir Awa puis Issa, c'est pareil que choisir Issa puis Awa. Combien de paires différentes peut-on faire ?",
        reponses: ["10"],
        erreurs: [
          { reponse: "20", type: "denombrement" },
          { reponse: "25", type: "denombrement" }
        ],
        indices: [
          "Rappel : choisir 2 délégués : l'ordre ne compte pas.",
          "Méthode : on compte les couples possibles, puis on divise par 2 car (Ali, Awa) = (Awa, Ali).",
          "Étape intermédiaire : 5 × 4 = 20 couples ordonnés."
        ],
        correction: "C(5, 2) = (5 × 4) ÷ 2 = 10 façons."
      }
    ],
    "Nombres complexes": [
      {
        enonce: "Calcule le module de z = 3 + 4i.",
        reformulation: "Le module de a + bi, c'est √(a² + b²). Remplace a par 3 et b par 4.",
        reponses: ["5"],
        erreurs: [
          { reponse: "7", type: "complexe" },
          { reponse: "25", type: "complexe" }
        ],
        indices: [
          "Rappel : |a + ib| = √(a² + b²).",
          "Méthode : calcule 3² + 4².",
          "Étape intermédiaire : 9 + 16 = 25."
        ],
        correction: "|z| = √(3² + 4²) = √25 = 5."
      }
    ],
    "Courbes paramétrées": [],
    "Géométrie dans l'espace": []
  }
};

// =====================================================
// TESTS DIAGNOSTIQUES (première connexion)
// Une seule tentative par question, sans indice.
// « notion » sert à dire à l'élève ce qu'il maîtrise ou non.
// Une classe sans test passe directement au travail par chapitre.
// =====================================================

const testsDiagnostiques = {
  "6e": [
    {
      notion: "Tables de multiplication",
      enonce: "Calcule : 6 × 8",
      reformulation: "Combien font 6 fois 8 ?",
      reponses: ["48"],
      erreurs: [
        { reponse: "42", type: "table" },
        { reponse: "54", type: "table" },
        { reponse: "56", type: "table" },
        { reponse: "14", type: "operation" }
      ]
    },
    {
      notion: "Tables de multiplication",
      enonce: "Calcule : 9 × 7",
      reformulation: "Combien font 9 fois 7 ?",
      reponses: ["63"],
      erreurs: [
        { reponse: "56", type: "table" },
        { reponse: "72", type: "table" },
        { reponse: "54", type: "table" },
        { reponse: "16", type: "operation" }
      ]
    },
    {
      notion: "Addition posée",
      enonce: "Calcule : 345 + 278",
      reformulation: "Additionne 345 et 278. Tu peux poser l'addition en colonnes.",
      reponses: ["623"],
      erreurs: [
        { reponse: "513", type: "retenue" },
        { reponse: "67", type: "operation" }
      ]
    },
    {
      notion: "Soustraction posée",
      enonce: "Calcule : 503 − 128",
      reformulation: "Enlève 128 à 503. Tu peux poser la soustraction en colonnes.",
      reponses: ["375"],
      erreurs: [
        { reponse: "425", type: "soustraction" },
        { reponse: "631", type: "operation" }
      ]
    },
    {
      notion: "Multiplication posée",
      enonce: "Calcule : 23 × 5",
      reformulation: "Combien font 23 fois 5 ?",
      reponses: ["115"],
      erreurs: [
        { reponse: "105", type: "retenue" },
        { reponse: "28", type: "operation" }
      ]
    },
    {
      notion: "Division",
      enonce: "Calcule : 84 ÷ 4",
      reformulation: "On partage 84 en 4 parts égales. Combien y a-t-il dans chaque part ?",
      reponses: ["21"],
      erreurs: [
        { reponse: "336", type: "operation" },
        { reponse: "88", type: "operation" },
        { reponse: "80", type: "operation" }
      ]
    },
    {
      notion: "Nombres décimaux",
      enonce: "Calcule : 2,5 + 1,35",
      reformulation: "Additionne 2,5 et 1,35. Aligne bien les virgules.",
      reponses: ["3.85"],
      erreurs: [
        { reponse: "1.6", type: "virgule" },
        { reponse: "3.4", type: "virgule" },
        { reponse: "3.40", type: "virgule" }
      ]
    },
    {
      notion: "Fractions simples",
      enonce: "Quelle est la moitié de 18 ?",
      reformulation: "On partage 18 en 2 parts égales. Combien y a-t-il dans chaque part ?",
      reponses: ["9"],
      erreurs: [
        { reponse: "36", type: "operation" }
      ]
    }
  ],

  "3e": [
    {
      notion: "Nombres relatifs",
      enonce: "Calcule : (−3) × (−4)",
      reformulation: "Multiplie 3 par 4. Puis trouve le signe : moins fois moins donne plus.",
      reponses: ["12"],
      erreurs: [
        { reponse: "-12", type: "signe" },
        { reponse: "-7", type: "operation" },
        { reponse: "7", type: "operation" }
      ]
    },
    {
      notion: "Fractions",
      enonce: "Calcule : 2/3 + 1/6",
      reformulation: "Mets les deux fractions sur le même bas (6), puis additionne les hauts.",
      reponses: ["5/6", "10/12"],
      erreurs: [
        { reponse: "3/9", type: "fraction" },
        { reponse: "1/3", type: "fraction" }
      ]
    },
    {
      notion: "Équations",
      enonce: "Résous : 2x + 3 = 11. Que vaut x ?",
      reformulation: "Trouve le nombre x. Si on le multiplie par 2 et qu'on ajoute 3, on doit trouver 11.",
      reponses: ["4"],
      erreurs: [
        { reponse: "7", type: "equation" },
        { reponse: "5.5", type: "equation" },
        { reponse: "8", type: "equation" }
      ]
    },
    {
      notion: "Puissances",
      enonce: "Calcule : 3² + 4²",
      reformulation: "3² veut dire 3 × 3, et 4² veut dire 4 × 4. Calcule les deux, puis additionne.",
      reponses: ["25"],
      erreurs: [
        { reponse: "14", type: "puissance" },
        { reponse: "49", type: "puissance" }
      ]
    },
    {
      notion: "Priorités des opérations",
      enonce: "Calcule : 7 + 3 × 5",
      reformulation: "Calcule 7 + 3 × 5. Attention : la multiplication se fait avant l'addition.",
      reponses: ["22"],
      erreurs: [
        { reponse: "50", type: "priorite" }
      ]
    },
    {
      notion: "Nombres décimaux",
      enonce: "Calcule : 0,4 × 0,5",
      reformulation: "Multiplie d'abord 4 par 5. Puis compte combien de chiffres il y a après la virgule dans les deux nombres de départ.",
      reponses: ["0.2", "0.20"],
      erreurs: [
        { reponse: "2", type: "virgule" },
        { reponse: "0.02", type: "virgule" },
        { reponse: "0.9", type: "operation" }
      ]
    }
  ]
};

// Les deux séries de terminale ont le même test de prérequis.
testsDiagnostiques["Tle A"] = [
  {
    notion: "Équations",
    enonce: "Résous : 2x − 6 = 0. Que vaut x ?",
    reformulation: "Trouve le nombre x. Si on le multiplie par 2 et qu'on enlève 6, on doit trouver 0.",
    reponses: ["3"],
    erreurs: [
      { reponse: "-3", type: "equation" },
      { reponse: "12", type: "equation" }
    ]
  },
  {
    notion: "Calcul avec une fonction",
    enonce: "f(x) = x² − 3x. Calcule f(4).",
    reformulation: "Remplace x par 4 dans x² − 3x, puis calcule.",
    reponses: ["4"],
    erreurs: [
      { reponse: "-4", type: "puissance" }
    ]
  },
  {
    notion: "Fractions",
    enonce: "Calcule les 3/4 de 20.",
    reformulation: "Divise 20 en 4 parts égales, puis prends 3 de ces parts.",
    reponses: ["15"],
    erreurs: [
      { reponse: "5", type: "fraction" }
    ]
  },
  {
    notion: "Pourcentages",
    enonce: "Un prix de 50 F augmente de 20 %. Quel est le nouveau prix, en F ?",
    reformulation: "Calcule d'abord 20 % de 50 F. Puis ajoute ce montant au prix de départ.",
    reponses: ["60"],
    erreurs: [
      { reponse: "70", type: "pourcentage" },
      { reponse: "10", type: "pourcentage" }
    ]
  }
];
testsDiagnostiques["Tle D"] = testsDiagnostiques["Tle A"];

// =====================================================
// LEXIQUE : mots expliqués sous la question quand l'élève
// clique sur « Je ne comprends pas la question ».
// Pour ajouter un mot : copiez une ligne et changez-la.
// =====================================================
const lexique = [
  { mot: "distincts", sens: "différents, pas au même endroit" },
  { mot: "sécantes", sens: "qui se croisent" },
  { mot: "segment", sens: "morceau de droite qui s'arrête aux deux bouts" },
  { mot: "demi-droite", sens: "droite qui a un point de départ et ne s'arrête jamais de l'autre côté" },
  { mot: "extrémités", sens: "les deux bouts d'un segment" },
  { mot: "alignés", sens: "placés sur une même droite" },
  { mot: "milieu", sens: "point placé exactement à égale distance des deux bouts" },
  { mot: "parallèle", sens: "qui a la même direction, qui ne croise jamais l'autre droite" },
  { mot: "perpendiculaires", sens: "qui se croisent en formant un angle droit (90°)" },
  { mot: "centièmes", sens: "le 2e chiffre après la virgule (1/100)" },
  { mot: "dixièmes", sens: "le 1er chiffre après la virgule (1/10)" },
  { mot: "centaines", sens: "paquets de 100" },
  { mot: "dizaines", sens: "paquets de 10" },
  { mot: "milliers", sens: "paquets de 1 000" },
  { mot: "abscisse", sens: "le nombre qui donne la position sur l'axe horizontal (le 1er nombre des coordonnées)" },
  { mot: "ordonnée", sens: "le 2e nombre des coordonnées (position sur l'axe vertical)" },
  { mot: "arrondi", sens: "nombre le plus proche, plus simple à écrire" },
  { mot: "croissant", sens: "du plus petit au plus grand" },
  { mot: "décroissant", sens: "du plus grand au plus petit" },
  { mot: "quotient", sens: "résultat d'une division" },
  { mot: "produit", sens: "résultat d'une multiplication" },
  { mot: "différence", sens: "résultat d'une soustraction" },
  { mot: "somme", sens: "résultat d'une addition" },
  { mot: "reste", sens: "ce qui reste après avoir fait tous les paquets complets d'une division" },
  { mot: "astucieusement", sens: "de façon maline, sans long calcul" },
  { mot: "adjacents", sens: "angles côte à côte, qui ont un côté en commun" },
  { mot: "aigu", sens: "angle plus petit qu'un angle droit (moins de 90°)" },
  { mot: "obtus", sens: "angle plus grand qu'un angle droit (entre 90° et 180°)" },
  { mot: "sommet", sens: "la pointe d'un angle, là où les deux côtés se rejoignent" },
  { mot: "bissectrice", sens: "demi-droite qui coupe un angle en deux angles égaux" },
  { mot: "rapporteur", sens: "instrument pour mesurer les angles en degrés" },
  { mot: "valeur absolue", sens: "le nombre sans son signe moins (une distance, toujours positive)" },
  { mot: "encadrement", sens: "deux nombres entre lesquels se trouve un autre nombre" },
  { mot: "intervalle", sens: "tous les nombres compris entre deux bornes" },
  { mot: "irrationnel", sens: "nombre qui ne s'écrit pas comme une fraction de deux entiers" },
  { mot: "colinéaires", sens: "vecteurs qui ont la même direction" },
  { mot: "norme", sens: "la longueur d'un vecteur" },
  { mot: "coordonnées", sens: "les deux nombres (x ; y) qui donnent la position" },
  { mot: "parallélogramme", sens: "quadrilatère dont les côtés opposés sont parallèles deux à deux" },
  { mot: "déterminant", sens: "nombre calculé avec xy' − yx' pour savoir si deux vecteurs sont colinéaires" },
  { mot: "diagonale", sens: "segment qui relie deux coins opposés" },
  { mot: "effectif", sens: "nombre de fois qu'une valeur apparaît" },
  { mot: "fréquence", sens: "effectif divisé par l'effectif total" },
  { mot: "médiane", sens: "la valeur du milieu quand la série est rangée" },
  { mot: "mode", sens: "la valeur qui revient le plus souvent" },
  { mot: "étendue", sens: "plus grande valeur moins plus petite valeur" },
  { mot: "variance", sens: "mesure de l'écart des valeurs autour de la moyenne" },
  { mot: "écart-type", sens: "racine carrée de la variance" },
  { mot: "cumulé", sens: "qu'on additionne au fur et à mesure" },
  { mot: "coefficient", sens: "nombre qui donne le poids, l'importance" },
  { mot: "raison", sens: "nombre qu'on ajoute (suite arithmétique) ou par lequel on multiplie (suite géométrique) à chaque fois" },
  { mot: "terme", sens: "un des nombres de la suite" },
  { mot: "limite", sens: "valeur dont on se rapproche" },
  { mot: "asymptote", sens: "droite dont la courbe se rapproche de plus en plus sans la toucher" },
  { mot: "tangente", sens: "droite qui touche la courbe en un point en suivant sa direction" },
  { mot: "dérivée", sens: "fonction qui donne la pente de la courbe en chaque point" },
  { mot: "coefficient directeur", sens: "la pente d'une droite (le nombre a dans y = ax + b)" },
  { mot: "ordonnée à l'origine", sens: "le nombre b dans y = ax + b (là où la droite coupe l'axe vertical)" },
  { mot: "converge", sens: "se rapproche d'un nombre précis" },
  { mot: "majorée", sens: "qui ne dépasse jamais un certain nombre" },
  { mot: "récurrence", sens: "raisonnement en deux étapes : on vérifie un premier cas, puis on montre qu'on passe d'un cas au suivant" },
  { mot: "covariance", sens: "nombre qui dit si x et y varient ensemble" },
  { mot: "corrélation", sens: "lien entre deux séries de nombres" },
  { mot: "nuage de points", sens: "dessin de tous les points (x ; y) d'une série statistique" },
  { mot: "marginal", sens: "total d'une ligne ou d'une colonne" },
  { mot: "continue", sens: "dont on trace la courbe sans lever le crayon" },
  { mot: "primitive", sens: "fonction dont la dérivée est la fonction donnée" },
  { mot: "intégrale", sens: "aire sous la courbe, calculée avec une primitive" },
  { mot: "intérêts composés", sens: "chaque année les intérêts s'ajoutent au capital et rapportent à leur tour" },
];
