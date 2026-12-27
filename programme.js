// =====================================================
// PROGRAMME DE MATHÉMATIQUES ET EXERCICES
// Pour ajouter un exercice : copiez un bloc { ... },
// collez-le dans la liste [ ] du bon chapitre, puis
// changez l'énoncé, les réponses, les indices et la correction.
// Un chapitre avec une liste vide [] s'affiche quand même,
// avec le message « exercices bientôt disponibles ».
// =====================================================

const programme = {
  "6e": {
    "Éléments de géométrie": [],
    "Numération": [],
    "Opérations": [
      {
        enonce: "Calcule : 7 + 3 × 5",
        reponses: ["22"],
        indices: [
          "Rappel : la multiplication se fait avant l'addition.",
          "Méthode : calcule d'abord 3 × 5.",
          "Étape intermédiaire : 3 × 5 = 15. Il reste 7 + 15."
        ],
        correction: "3 × 5 = 15, puis 7 + 15 = 22."
      }
    ],
    "Angles": [],
    "Comparaison": [],
    "Parallélogramme": [
      {
        enonce: "Un parallélogramme a des côtés de 6 cm et 4 cm. Quel est son périmètre, en cm ?",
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
        reponses: ["3/4", "0.75"],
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
        reponses: ["-4"],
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
    "Nombres réels": [],
    "Produit d'un vecteur par un réel": [],
    "Coordonnées d'un vecteur": [],
    "Racines carrées": [
      {
        enonce: "Calcule : √36 + √64",
        reponses: ["14"],
        indices: [
          "Rappel : √a est le nombre positif dont le carré vaut a.",
          "Méthode : calcule chaque racine séparément.",
          "Étape intermédiaire : √36 = 6. Et √64 ?"
        ],
        correction: "√36 = 6 et √64 = 8, donc 6 + 8 = 14."
      }
    ],
    "Polynômes": [],
    "Équations et inéquations": [
      {
        enonce: "Résous l'équation : 3x − 5 = 16",
        reponses: ["7"],
        indices: [
          "Rappel : résoudre une équation, c'est trouver la valeur de x qui rend l'égalité vraie.",
          "Méthode : ajoute 5 des deux côtés, puis divise par 3.",
          "Étape intermédiaire : 3x = 21."
        ],
        correction: "3x − 5 = 16, donc 3x = 21, donc x = 7."
      }
    ],
    "Fractions rationnelles": [],
    "Rapport de projection": [],
    "Théorème de Pythagore": [
      {
        enonce: "ABC est rectangle en A, avec AB = 6 et AC = 8. Calcule BC.",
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
    "Droites": [],
    "Systèmes d'équations": [],
    "Angles inscrits": [],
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
        reponses: ["7"],
        indices: [
          "Rappel : la dérivée de x² est 2x.",
          "Méthode : dérive terme à terme, puis remplace x par 2.",
          "Étape intermédiaire : f′(x) = 6x − 5."
        ],
        correction: "f′(x) = 6x − 5, donc f′(2) = 12 − 5 = 7."
      }
    ],
    "Logarithme népérien": [],
    "Fonction exponentielle": [],
    "Équations et systèmes": [],
    "Dénombrement et probabilités": [
      {
        enonce: "Une urne contient 3 boules rouges et 2 vertes. On tire une boule. Quelle est la probabilité qu'elle soit rouge ?",
        reponses: ["3/5", "0.6"],
        indices: [
          "Rappel : probabilité = cas favorables ÷ cas possibles.",
          "Méthode : compte le nombre total de boules.",
          "Étape intermédiaire : 3 boules rouges sur 5 boules."
        ],
        correction: "3 cas favorables sur 5 cas possibles : 3/5."
      }
    ]
  },

  "Tle D": {
    "Suites numériques": [
      {
        enonce: "(uₙ) est une suite arithmétique avec u₀ = 3 et r = 4. Calcule u₁₀.",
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
    "Logarithme, puissance et exponentielle": [],
    "Équations différentielles": [],
    "Dénombrement et probabilités": [
      {
        enonce: "Une urne contient 3 boules rouges et 2 vertes. On tire une boule. Quelle est la probabilité qu'elle soit rouge ?",
        reponses: ["3/5", "0.6"],
        indices: [
          "Rappel : probabilité = cas favorables ÷ cas possibles.",
          "Méthode : compte le nombre total de boules.",
          "Étape intermédiaire : 3 boules rouges sur 5 boules."
        ],
        correction: "3 cas favorables sur 5 cas possibles : 3/5."
      }
    ],
    "Nombres complexes": [],
    "Courbes paramétrées": [],
    "Géométrie dans l'espace": []
  }
};
