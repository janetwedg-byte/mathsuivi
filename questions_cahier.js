// =====================================================================
// SAKAL+ — questions du cahier d'exercices, pour les 4 chapitres retenus par classe
// (fichier produit automatiquement à partir de cahier_de_maths.html)
// =====================================================================
const questionsCahier = {
 "6e": {
  "Éléments de géométrie": [
   {
    "enonce": "Complète : par deux points distincts A et B, il passe … droite.",
    "reponses": [
     "une",
     "1",
     "une seule",
     "une et une seule"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Droites et points",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "deux",
      "type": "cours"
     },
     {
      "reponse": "2",
      "type": "cours"
     },
     {
      "reponse": "plusieurs",
      "type": "cours"
     }
    ],
    "indices": [
     "Essaie de tracer deux droites différentes qui passent par A et par B."
    ],
    "correction": "Par deux points distincts, il passe une et une seule droite.",
    "notion": "droites_points"
   },
   {
    "enonce": "Complète : deux droites sécantes ont … point commun.",
    "reponses": [
     "un",
     "1",
     "un seul"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Droites sécantes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "deux",
      "type": "cours"
     },
     {
      "reponse": "2",
      "type": "cours"
     },
     {
      "reponse": "aucun",
      "type": "cours"
     },
     {
      "reponse": "0",
      "type": "cours"
     }
    ],
    "indices": [
     "« Sécantes » veut dire qui se coupent."
    ],
    "correction": "Deux droites sécantes ont un seul point commun : leur point d'intersection.",
    "notion": "droites_points"
   },
   {
    "enonce": "Quelle notation désigne le segment d'extrémités A et B ?",
    "reponses": [
     "[AB]"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Notations",
    "source": "cahier",
    "choix": [
     "AB",
     "(AB)",
     "[AB]",
     "[AB)"
    ],
    "erreurs": [
     {
      "reponse": "(AB)",
      "type": "notation_figure"
     },
     {
      "reponse": "[AB)",
      "type": "notation_figure"
     },
     {
      "reponse": "AB",
      "type": "notation_figure"
     }
    ],
    "indices": [
     "Un segment est limité des deux côtés."
    ],
    "correction": "[AB] est le segment, (AB) la droite, [AB) la demi-droite et AB la longueur.",
    "notion": "notations_geo"
   },
   {
    "enonce": "Que désigne [AB) ?",
    "reponses": [
     "la demi-droite d'origine A passant par B"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Notations",
    "source": "cahier",
    "choix": [
     "la demi-droite d'origine B passant par A",
     "le segment d'extrémités A et B",
     "la droite (AB)",
     "la demi-droite d'origine A passant par B"
    ],
    "erreurs": [
     {
      "reponse": "la demi-droite d'origine B passant par A",
      "type": "inversion"
     },
     {
      "reponse": "le segment d'extrémités A et B",
      "type": "notation_figure"
     },
     {
      "reponse": "la droite (AB)",
      "type": "notation_figure"
     }
    ],
    "indices": [
     "Le crochet montre l'origine."
    ],
    "correction": "Le crochet est du côté de A : la demi-droite commence en A, passe par B et ne s'arrête pas.",
    "notion": "notations_geo"
   },
   {
    "enonce": "Vrai ou faux : on peut mesurer la longueur de la demi-droite [AB).",
    "reponses": [
     "Faux"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Faux",
     "Vrai"
    ],
    "erreurs": [
     {
      "reponse": "Vrai",
      "type": "geometrie"
     }
    ],
    "indices": [
     "Une demi-droite s'arrête-t-elle quelque part ?"
    ],
    "correction": "Faux : une demi-droite est illimitée. On ne mesure que la longueur d'un segment.",
    "notion": "droites_points"
   },
   {
    "enonce": "M est un point du segment [AB]. On écrit :",
    "reponses": [
     "M ∈ [AB]"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Appartenance",
    "source": "cahier",
    "choix": [
     "M ⊂ [AB]",
     "M ∉ [AB]",
     "[AB] ∈ M",
     "M ∈ [AB]"
    ],
    "erreurs": [
     {
      "reponse": "M ⊂ [AB]",
      "type": "notation"
     },
     {
      "reponse": "[AB] ∈ M",
      "type": "notation"
     },
     {
      "reponse": "M ∉ [AB]",
      "type": "geometrie"
     }
    ],
    "indices": [
     "Un point est un élément : quel symbole relie un élément à un ensemble ?"
    ],
    "correction": "Un point appartient à un ensemble de points : M ∈ [AB].",
    "notion": "droites_points"
   },
   {
    "enonce": "Complète : le symbole ⊂ se lit « est … dans ».",
    "reponses": [
     "inclus",
     "contenu"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Symboles",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "appartient",
      "type": "notation"
     }
    ],
    "indices": [
     "On l'utilise entre deux ensembles de points."
    ],
    "correction": "⊂ se lit « est inclus dans » ; il s'utilise entre deux ensembles, par exemple [BC] ⊂ [AD].",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. Complète : B … [AC]",
    "reponses": [
     "∈"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Appartenance et inclusion",
    "source": "cahier",
    "choix": [
     "⊂",
     "∉",
     "⊄",
     "∈"
    ],
    "erreurs": [
     {
      "reponse": "∉",
      "type": "geometrie"
     },
     {
      "reponse": "⊂",
      "type": "notation"
     },
     {
      "reponse": "⊄",
      "type": "notation"
     }
    ],
    "indices": [
     "B est-il entre A et C ? B est-il un point ou un ensemble ?"
    ],
    "correction": "B est entre A et C, et c'est un point : B ∈ [AC].",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. Complète : D … [AC]",
    "reponses": [
     "∉"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Appartenance et inclusion",
    "source": "cahier",
    "choix": [
     "∈",
     "⊂",
     "∉",
     "⊄"
    ],
    "erreurs": [
     {
      "reponse": "∈",
      "type": "geometrie"
     },
     {
      "reponse": "⊂",
      "type": "notation"
     },
     {
      "reponse": "⊄",
      "type": "notation"
     }
    ],
    "indices": [
     "D est-il entre A et C ?"
    ],
    "correction": "D est après C, il n'est pas sur le segment : D ∉ [AC].",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. Complète : [BC] … [AD]",
    "reponses": [
     "⊂"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Appartenance et inclusion",
    "source": "cahier",
    "choix": [
     "∉",
     "∈",
     "⊄",
     "⊂"
    ],
    "erreurs": [
     {
      "reponse": "∈",
      "type": "notation"
     },
     {
      "reponse": "⊄",
      "type": "geometrie"
     },
     {
      "reponse": "∉",
      "type": "notation"
     }
    ],
    "indices": [
     "[BC] est un ensemble de points."
    ],
    "correction": "Tous les points de [BC] sont sur [AD] : [BC] ⊂ [AD].",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. [AB] ∩ [BC] est égal à…",
    "reponses": [
     "{B}"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Intersection et réunion",
    "source": "cahier",
    "choix": [
     "[AC]",
     "[AB]",
     "∅",
     "{B}"
    ],
    "erreurs": [
     {
      "reponse": "[AC]",
      "type": "intersection"
     },
     {
      "reponse": "∅",
      "type": "intersection"
     },
     {
      "reponse": "[AB]",
      "type": "intersection"
     }
    ],
    "indices": [
     "Quels points sont à la fois sur [AB] et sur [BC] ?"
    ],
    "correction": "Seul le point B est commun aux deux segments : [AB] ∩ [BC] = {B}.",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. [AB] ∪ [BC] est égal à…",
    "reponses": [
     "[AC]"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Intersection et réunion",
    "source": "cahier",
    "choix": [
     "[BC]",
     "[AC]",
     "[AD]",
     "{B}"
    ],
    "erreurs": [
     {
      "reponse": "{B}",
      "type": "intersection"
     },
     {
      "reponse": "[AD]",
      "type": "intersection"
     },
     {
      "reponse": "[BC]",
      "type": "intersection"
     }
    ],
    "indices": [
     "La réunion rassemble les points des deux segments."
    ],
    "correction": "Mis bout à bout, [AB] et [BC] forment [AC].",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre. [AB] ∩ [CD] est égal à…",
    "reponses": [
     "∅"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Intersection et réunion",
    "source": "cahier",
    "choix": [
     "{B}",
     "[BC]",
     "∅",
     "[AD]"
    ],
    "erreurs": [
     {
      "reponse": "{B}",
      "type": "intersection"
     },
     {
      "reponse": "[BC]",
      "type": "intersection"
     },
     {
      "reponse": "[AD]",
      "type": "intersection"
     }
    ],
    "indices": [
     "Ces deux segments se touchent-ils ?"
    ],
    "correction": "Ils n'ont aucun point commun : leur intersection est l'ensemble vide ∅.",
    "notion": "droites_points"
   },
   {
    "enonce": "A, B, C et D sont placés sur une droite dans cet ordre, avec AB = 3 cm, BC = 2 cm et CD = 4 cm. Combien mesure AD, en cm ?",
    "reponses": [
     "9"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Longueurs sur une droite",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "7",
      "type": "oubli_etape"
     },
     {
      "reponse": "5",
      "type": "oubli_etape"
     },
     {
      "reponse": "6",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "AD = AB + BC + CD."
    ],
    "correction": "3 + 2 + 4 = 9 cm.",
    "notion": "droites_points"
   },
   {
    "enonce": "FG = 6 cm et H est le milieu du segment [FG]. Combien mesure FH, en cm ?",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Géométrie",
    "competence": "Milieu",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "6",
      "type": "cours"
     },
     {
      "reponse": "12",
      "type": "cours"
     }
    ],
    "indices": [
     "Le milieu partage le segment en deux longueurs égales."
    ],
    "correction": "FH = FG ÷ 2 = 6 ÷ 2 = 3 cm.",
    "notion": "droites_points"
   },
   {
    "enonce": "Sur un segment [AB] de 6 cm, on place le point M tel que AM = 3,5 cm. Calcule BM, en cm.",
    "reponses": [
     "2,5"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Longueurs sur une droite",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9,5",
      "type": "geometrie"
     },
     {
      "reponse": "3,5",
      "type": "lecture"
     }
    ],
    "indices": [
     "M est entre A et B, donc AM + MB = AB."
    ],
    "correction": "BM = AB − AM = 6 − 3,5 = 2,5 cm.",
    "notion": "droites_points"
   },
   {
    "enonce": "Sur une route droite, le marché, l'école et le dispensaire sont placés dans cet ordre. Du marché à l'école : 650 m ; du marché au dispensaire : 1 900 m. Quelle distance sépare l'école du dispensaire, en m ?",
    "reponses": [
     "1250"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Longueurs sur une droite",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2550",
      "type": "geometrie"
     },
     {
      "reponse": "650",
      "type": "lecture"
     }
    ],
    "indices": [
     "L'école est entre le marché et le dispensaire."
    ],
    "correction": "1 900 − 650 = 1 250 m.",
    "notion": "droites_points"
   }
  ],
  "Numération": [
   {
    "enonce": "Dans 47,382, quel est le chiffre des centièmes ?",
    "reponses": [
     "8"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Chiffres et nombres",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "rang"
     },
     {
      "reponse": "2",
      "type": "rang"
     },
     {
      "reponse": "4",
      "type": "rang"
     }
    ],
    "indices": [
     "Le premier chiffre après la virgule est celui des dixièmes."
    ],
    "correction": "3 dixièmes, 8 centièmes, 2 millièmes : le chiffre des centièmes est 8.",
    "notion": "numeration"
   },
   {
    "enonce": "Dans 5 836, quel est le chiffre des centaines ?",
    "reponses": [
     "8"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Chiffres et nombres",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "58",
      "type": "chiffre_nombre"
     },
     {
      "reponse": "5",
      "type": "rang"
     },
     {
      "reponse": "3",
      "type": "rang"
     }
    ],
    "indices": [
     "Compte les rangs à partir des unités."
    ],
    "correction": "Unités 6, dizaines 3, centaines 8 : le chiffre des centaines est 8.",
    "notion": "numeration"
   },
   {
    "enonce": "Comment s'écrit en chiffres « deux mille quarante-sept » ?",
    "reponses": [
     "2 047"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Lecture des nombres",
    "source": "cahier",
    "choix": [
     "247",
     "2 470",
     "20 047",
     "2 047"
    ],
    "erreurs": [
     {
      "reponse": "247",
      "type": "rang"
     },
     {
      "reponse": "20 047",
      "type": "rang"
     },
     {
      "reponse": "2 470",
      "type": "rang"
     }
    ],
    "indices": [
     "Il n'y a pas de centaines."
    ],
    "correction": "2 milliers, 0 centaine, 4 dizaines, 7 unités : 2 047.",
    "notion": "numeration"
   },
   {
    "enonce": "Écris sous forme décimale : 3 unités et 7 centièmes.",
    "reponses": [
     "3,07"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Écriture décimale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3,7",
      "type": "virgule"
     },
     {
      "reponse": "3,007",
      "type": "rang"
     },
     {
      "reponse": "0,37",
      "type": "virgule"
     }
    ],
    "indices": [
     "Il n'y a pas de dixième : écris un 0 à sa place."
    ],
    "correction": "3 unités, 0 dixième, 7 centièmes : 3,07.",
    "notion": "numeration"
   },
   {
    "enonce": "Écris 37/100 sous forme décimale.",
    "reponses": [
     "0,37"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Fractions décimales",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3,7",
      "type": "virgule"
     },
     {
      "reponse": "0,037",
      "type": "virgule"
     },
     {
      "reponse": "37,1",
      "type": "virgule"
     }
    ],
    "indices": [
     "Diviser par 100 décale les chiffres de deux rangs."
    ],
    "correction": "37 ÷ 100 = 0,37.",
    "notion": "numeration"
   },
   {
    "enonce": "Vrai ou faux : 4,50 et 4,5 sont deux nombres égaux.",
    "reponses": [
     "Vrai"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Vrai",
     "Faux"
    ],
    "erreurs": [
     {
      "reponse": "Faux",
      "type": "partie_decimale"
     }
    ],
    "indices": [
     "Un zéro à la fin de la partie décimale change-t-il la valeur ?"
    ],
    "correction": "Vrai : 50 centièmes valent 5 dixièmes, donc 4,50 = 4,5.",
    "notion": "numeration"
   },
   {
    "enonce": "Dans 6 538, que vaut le chiffre 5 ?",
    "reponses": [
     "500"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Valeur de position",
    "source": "cahier",
    "choix": [
     "5",
     "50",
     "500",
     "5 000"
    ],
    "erreurs": [
     {
      "reponse": "5",
      "type": "rang"
     },
     {
      "reponse": "50",
      "type": "rang"
     },
     {
      "reponse": "5 000",
      "type": "rang"
     }
    ],
    "indices": [
     "Quel est le rang du 5 ?"
    ],
    "correction": "5 est le chiffre des centaines : il vaut 5 × 100 = 500.",
    "notion": "numeration"
   },
   {
    "enonce": "Dans 5 836, quel est le nombre de centaines ?",
    "reponses": [
     "58"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Nombre de centaines",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "chiffre_nombre"
     },
     {
      "reponse": "5",
      "type": "rang"
     }
    ],
    "indices": [
     "Combien de paquets de 100 y a-t-il dans 5 836 ?"
    ],
    "correction": "5 836 = 58 × 100 + 36 : il y a 58 centaines ; 8 est seulement le chiffre des centaines.",
    "notion": "numeration"
   },
   {
    "enonce": "Complète : 6 538 = 6 × 1 000 + 5 × 100 + … × 10 + 8.",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Décomposition",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "30",
      "type": "rang"
     },
     {
      "reponse": "38",
      "type": "chiffre_nombre"
     },
     {
      "reponse": "53",
      "type": "chiffre_nombre"
     }
    ],
    "indices": [
     "Quel est le chiffre des dizaines ?"
    ],
    "correction": "Le chiffre des dizaines de 6 538 est 3.",
    "notion": "numeration"
   },
   {
    "enonce": "Quel nombre est égal à 7 × 100 + 4 × 1 + 2 × 0,1 ?",
    "reponses": [
     "704,2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Décomposition",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "742",
      "type": "rang"
     },
     {
      "reponse": "74,2",
      "type": "rang"
     },
     {
      "reponse": "704,02",
      "type": "rang"
     }
    ],
    "indices": [
     "Il n'y a pas de dizaines."
    ],
    "correction": "700 + 4 + 0,2 = 704,2.",
    "notion": "numeration"
   },
   {
    "enonce": "2,65 = …/100. Quel est le numérateur ?",
    "reponses": [
     "265"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Fractions décimales",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "65",
      "type": "partie_decimale"
     },
     {
      "reponse": "26,5",
      "type": "virgule"
     },
     {
      "reponse": "2,65",
      "type": "virgule"
     }
    ],
    "indices": [
     "Combien de centièmes y a-t-il dans 2,65 ?"
    ],
    "correction": "2,65 = 265 centièmes = 265/100.",
    "notion": "numeration"
   },
   {
    "enonce": "Quel est le plus grand nombre ?",
    "reponses": [
     "4,5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Comparaison",
    "source": "cahier",
    "choix": [
     "4,45",
     "4,5",
     "4,054",
     "4,405"
    ],
    "erreurs": [
     {
      "reponse": "4,45",
      "type": "partie_decimale"
     },
     {
      "reponse": "4,405",
      "type": "partie_decimale"
     },
     {
      "reponse": "4,054",
      "type": "partie_decimale"
     }
    ],
    "indices": [
     "Écris tous les nombres avec trois chiffres après la virgule."
    ],
    "correction": "4,500 > 4,450 > 4,405 > 4,054 : le plus grand est 4,5.",
    "notion": "numeration"
   },
   {
    "enonce": "Choisis le bon signe : 7,08 … 7,8",
    "reponses": [
     "<"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Comparaison",
    "source": "cahier",
    "choix": [
     ">",
     "=",
     "<"
    ],
    "erreurs": [
     {
      "reponse": ">",
      "type": "partie_decimale"
     },
     {
      "reponse": "=",
      "type": "partie_decimale"
     }
    ],
    "indices": [
     "Compare d'abord les chiffres des dixièmes."
    ],
    "correction": "0 dixième contre 8 dixièmes : 7,08 < 7,8.",
    "notion": "numeration"
   },
   {
    "enonce": "Range dans l'ordre croissant : 2,3 ; 2,15 ; 2,09",
    "reponses": [
     "2,09 ; 2,15 ; 2,3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Rangement",
    "source": "cahier",
    "choix": [
     "2,3 ; 2,15 ; 2,09",
     "2,15 ; 2,09 ; 2,3",
     "2,09 ; 2,15 ; 2,3",
     "2,3 ; 2,09 ; 2,15"
    ],
    "erreurs": [
     {
      "reponse": "2,3 ; 2,15 ; 2,09",
      "type": "ordre"
     },
     {
      "reponse": "2,3 ; 2,09 ; 2,15",
      "type": "partie_decimale"
     },
     {
      "reponse": "2,15 ; 2,09 ; 2,3",
      "type": "partie_decimale"
     }
    ],
    "indices": [
     "Écris 2,30 et compare."
    ],
    "correction": "2,09 < 2,15 < 2,30.",
    "notion": "numeration"
   },
   {
    "enonce": "Donne l'arrondi de 12,68 au dixième.",
    "reponses": [
     "12,7"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Arrondi",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "12,6",
      "type": "arrondi"
     },
     {
      "reponse": "13",
      "type": "rang"
     }
    ],
    "indices": [
     "Regarde le chiffre des centièmes."
    ],
    "correction": "Le chiffre des centièmes est 8 (5 ou plus) : on arrondit au-dessus, 12,7.",
    "notion": "numeration"
   },
   {
    "enonce": "Sur une droite graduée en dixièmes, le point A est à la 4e graduation après 3. Quelle est son abscisse ?",
    "reponses": [
     "3,4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Droite graduée",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3,04",
      "type": "rang"
     },
     {
      "reponse": "7",
      "type": "operation"
     },
     {
      "reponse": "4,3",
      "type": "inversion"
     }
    ],
    "indices": [
     "Entre deux entiers, il y a 10 graduations : chacune vaut 0,1."
    ],
    "correction": "3 + 4 × 0,1 = 3,4.",
    "notion": "numeration"
   },
   {
    "enonce": "Combien y a-t-il de dizaines dans 4 572 ?",
    "reponses": [
     "457"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Nombre de dizaines",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "7",
      "type": "chiffre_nombre"
     },
     {
      "reponse": "45",
      "type": "rang"
     }
    ],
    "indices": [
     "Combien de paquets de 10 ?"
    ],
    "correction": "4 572 = 457 × 10 + 2 : il y a 457 dizaines.",
    "notion": "numeration"
   },
   {
    "enonce": "Une commune compte 12 450 habitants. Combien de milliers complets cela fait-il ?",
    "reponses": [
     "12"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Grands nombres",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "chiffre_nombre"
     },
     {
      "reponse": "124",
      "type": "rang"
     }
    ],
    "indices": [
     "1 millier = 1 000."
    ],
    "correction": "12 450 = 12 × 1 000 + 450 : 12 milliers complets.",
    "notion": "numeration"
   },
   {
    "enonce": "Au marché, Awa achète 1,25 kg de mil et Fanta 1,3 kg. Quelle est la plus grande quantité, en kg ?",
    "reponses": [
     "1,3"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Comparaison",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1,25",
      "type": "partie_decimale"
     }
    ],
    "indices": [
     "Écris 1,30 et compare avec 1,25."
    ],
    "correction": "1,30 > 1,25 : c'est Fanta qui en a le plus, 1,3 kg.",
    "notion": "numeration"
   },
   {
    "enonce": "Un sac de riz coûte 18 750 F. Arrondis ce prix au millier de francs.",
    "reponses": [
     "19000"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Arrondi",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "18000",
      "type": "arrondi"
     },
     {
      "reponse": "18700",
      "type": "rang"
     },
     {
      "reponse": "18800",
      "type": "arrondi"
     }
    ],
    "indices": [
     "Regarde le chiffre des centaines."
    ],
    "correction": "Le chiffre des centaines est 7 (5 ou plus) : on arrondit à 19 000 F.",
    "notion": "numeration"
   }
  ],
  "Opérations": [
   {
    "enonce": "Le résultat d'une multiplication s'appelle…",
    "reponses": [
     "un produit"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vocabulaire des opérations",
    "source": "cahier",
    "choix": [
     "une somme",
     "un quotient",
     "une différence",
     "un produit"
    ],
    "erreurs": [
     {
      "reponse": "une somme",
      "type": "vocabulaire"
     },
     {
      "reponse": "une différence",
      "type": "vocabulaire"
     },
     {
      "reponse": "un quotient",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Somme, différence, produit, quotient : lequel va avec « fois » ?"
    ],
    "correction": "Addition → somme ; soustraction → différence ; multiplication → produit ; division → quotient.",
    "notion": "multiplication"
   },
   {
    "enonce": "Le résultat d'une soustraction s'appelle…",
    "reponses": [
     "une différence"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vocabulaire des opérations",
    "source": "cahier",
    "choix": [
     "une différence",
     "une somme",
     "un produit",
     "un quotient"
    ],
    "erreurs": [
     {
      "reponse": "une somme",
      "type": "vocabulaire"
     },
     {
      "reponse": "un produit",
      "type": "vocabulaire"
     },
     {
      "reponse": "un quotient",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Pense à « la différence d'âge »."
    ],
    "correction": "Le résultat d'une soustraction est une différence.",
    "notion": "multiplication"
   },
   {
    "enonce": "Complète : l'élément neutre de la multiplication est …",
    "reponses": [
     "1",
     "un"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Élément neutre",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "cours"
     },
     {
      "reponse": "zéro",
      "type": "cours"
     }
    ],
    "indices": [
     "Par quel nombre multiplier 7 pour obtenir encore 7 ?"
    ],
    "correction": "a × 1 = a pour tout nombre a : l'élément neutre est 1.",
    "notion": "multiplication"
   },
   {
    "enonce": "Dans la division euclidienne a = b × q + r, le reste r doit être … à b.",
    "reponses": [
     "strictement inférieur"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Division euclidienne",
    "source": "cahier",
    "choix": [
     "strictement inférieur",
     "supérieur ou égal",
     "supérieur",
     "égal"
    ],
    "erreurs": [
     {
      "reponse": "supérieur",
      "type": "cours"
     },
     {
      "reponse": "égal",
      "type": "cours"
     },
     {
      "reponse": "supérieur ou égal",
      "type": "cours"
     }
    ],
    "indices": [
     "Si r était plus grand que b, on pourrait encore ajouter 1 au quotient."
    ],
    "correction": "Le reste est toujours strictement inférieur au diviseur : r < b.",
    "notion": "decimaux"
   },
   {
    "enonce": "Vrai ou faux : 3 + 4 × 2 = 14.",
    "reponses": [
     "Faux"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Priorités",
    "source": "cahier",
    "choix": [
     "Faux",
     "Vrai"
    ],
    "erreurs": [
     {
      "reponse": "Vrai",
      "type": "priorite"
     }
    ],
    "indices": [
     "Quelle opération fait-on en premier ?"
    ],
    "correction": "Faux : la multiplication passe d'abord, 3 + 4 × 2 = 3 + 8 = 11.",
    "notion": "priorites"
   },
   {
    "enonce": "9 × 7 = ?",
    "reponses": [
     "63"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Tables de multiplication",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "54",
      "type": "table"
     },
     {
      "reponse": "56",
      "type": "table"
     },
     {
      "reponse": "16",
      "type": "operation"
     }
    ],
    "indices": [
     "9 × 7, c'est 10 × 7 moins 7."
    ],
    "correction": "10 × 7 = 70 et 70 − 7 = 63.",
    "notion": "multiplication"
   },
   {
    "enonce": "8 × 6 = ?",
    "reponses": [
     "48"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Tables de multiplication",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "42",
      "type": "table"
     },
     {
      "reponse": "54",
      "type": "table"
     },
     {
      "reponse": "14",
      "type": "operation"
     }
    ],
    "indices": [
     "8 × 6, c'est le double de 4 × 6."
    ],
    "correction": "4 × 6 = 24 et 2 × 24 = 48.",
    "notion": "multiplication"
   },
   {
    "enonce": "Calcule A = 18 + 6 × (9 − 4).",
    "reponses": [
     "48"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Priorités",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "120",
      "type": "priorite"
     },
     {
      "reponse": "68",
      "type": "priorite"
     }
    ],
    "indices": [
     "D'abord les parenthèses, puis la multiplication."
    ],
    "correction": "9 − 4 = 5 ; 6 × 5 = 30 ; 18 + 30 = 48.",
    "notion": "priorites"
   },
   {
    "enonce": "Calcule B = 56 ÷ 8 − 3 × 2 + 1.",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Priorités",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "priorite"
     },
     {
      "reponse": "0",
      "type": "priorite"
     }
    ],
    "indices": [
     "Fais d'abord 56 ÷ 8 et 3 × 2."
    ],
    "correction": "7 − 6 + 1 = 2.",
    "notion": "priorites"
   },
   {
    "enonce": "Calcule D = 36 ÷ 4 × 3.",
    "reponses": [
     "27"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Priorités",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "priorite_gauche"
     }
    ],
    "indices": [
     "÷ et × ont la même priorité : calcule de gauche à droite."
    ],
    "correction": "36 ÷ 4 = 9, puis 9 × 3 = 27.",
    "notion": "priorites"
   },
   {
    "enonce": "Calcule C = 4,5 × 2 + 3,75.",
    "reponses": [
     "12,75"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul avec des décimaux",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "11,85",
      "type": "virgule"
     },
     {
      "reponse": "25,875",
      "type": "priorite"
     }
    ],
    "indices": [
     "4,5 × 2, c'est le double de 4,5."
    ],
    "correction": "4,5 × 2 = 9 ; 9 + 3,75 = 12,75.",
    "notion": "decimaux"
   },
   {
    "enonce": "Calcule astucieusement 25 × 17 × 4.",
    "reponses": [
     "1700"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul astucieux",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "170",
      "type": "zero"
     },
     {
      "reponse": "1070",
      "type": "operation"
     }
    ],
    "indices": [
     "Commence par 25 × 4."
    ],
    "correction": "25 × 4 = 100, et 100 × 17 = 1 700.",
    "notion": "multiplication"
   },
   {
    "enonce": "Calcule astucieusement 48 × 101.",
    "reponses": [
     "4848"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Distributivité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4800",
      "type": "distributivite"
     },
     {
      "reponse": "48048",
      "type": "distributivite"
     }
    ],
    "indices": [
     "101 = 100 + 1."
    ],
    "correction": "48 × 101 = 48 × 100 + 48 × 1 = 4 800 + 48 = 4 848.",
    "notion": "multiplication"
   },
   {
    "enonce": "Calcule H = [(8 + 5) × 3] − 2 + (3 × 8).",
    "reponses": [
     "61"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Priorités",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "37",
      "type": "oubli_etape"
     },
     {
      "reponse": "13",
      "type": "priorite"
     }
    ],
    "indices": [
     "Commence par les parenthèses intérieures."
    ],
    "correction": "(8 + 5) × 3 = 39 ; 39 − 2 + 24 = 61.",
    "notion": "priorites"
   },
   {
    "enonce": "Pose la division euclidienne de 1 245 par 12. Quel est le quotient ?",
    "reponses": [
     "103"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Division euclidienne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "13",
      "type": "zero_quotient"
     },
     {
      "reponse": "104",
      "type": "operation"
     }
    ],
    "indices": [
     "En 12, combien de fois 12 ? Et dans 4 ?"
    ],
    "correction": "1 245 = 12 × 103 + 9 : le quotient est 103.",
    "notion": "division_euclidienne"
   },
   {
    "enonce": "Dans la division euclidienne de 1 245 par 12, quel est le reste ?",
    "reponses": [
     "9"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Division euclidienne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "103",
      "type": "lecture"
     },
     {
      "reponse": "21",
      "type": "operation"
     }
    ],
    "indices": [
     "Reste = 1 245 − 12 × 103."
    ],
    "correction": "12 × 103 = 1 236 ; 1 245 − 1 236 = 9.",
    "notion": "decimaux"
   },
   {
    "enonce": "Complète : … + 2,5 = 6",
    "reponses": [
     "3,5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Égalités à trou",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8,5",
      "type": "operation"
     },
     {
      "reponse": "4,5",
      "type": "soustraction"
     }
    ],
    "indices": [
     "Fais une soustraction."
    ],
    "correction": "6 − 2,5 = 3,5.",
    "notion": "decimaux"
   },
   {
    "enonce": "Complète : 27 ÷ … = 13,5",
    "reponses": [
     "2"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Égalités à trou",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0,5",
      "type": "division_decimale"
     },
     {
      "reponse": "13,5",
      "type": "lecture"
     }
    ],
    "indices": [
     "Par quel nombre multiplier 13,5 pour obtenir 27 ?"
    ],
    "correction": "13,5 × 2 = 27, donc 27 ÷ 2 = 13,5.",
    "notion": "decimaux"
   },
   {
    "enonce": "Au marché de Gaoua, Mariam achète 4 kg de riz à 550 F le kilogramme, 3 boîtes de tomate à 175 F la boîte et 2,5 L d'huile à 1 200 F le litre. Combien dépense-t-elle, en F ?",
    "reponses": [
     "5725"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Expression et priorités",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3925",
      "type": "lecture"
     },
     {
      "reponse": "3600",
      "type": "operation"
     }
    ],
    "indices": [
     "4 × 550 + 3 × 175 + 2,5 × 1 200."
    ],
    "correction": "2 200 + 525 + 3 000 = 5 725 F.",
    "notion": "priorites"
   },
   {
    "enonce": "Arsène achète 8 timbres fiscaux à 300 F l'un et 8 enveloppes à 25 F l'une. Combien paie-t-il, en F ?",
    "reponses": [
     "2600"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Distributivité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2425",
      "type": "distributivite"
     },
     {
      "reponse": "325",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "8 × 300 + 8 × 25, ou 8 × (300 + 25)."
    ],
    "correction": "8 × (300 + 25) = 8 × 325 = 2 600 F.",
    "notion": "decimaux"
   }
  ],
  "Angles": [
   {
    "enonce": "Un angle de 120° est…",
    "reponses": [
     "obtus"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Nature d'un angle",
    "source": "cahier",
    "choix": [
     "aigu",
     "plat",
     "obtus",
     "droit"
    ],
    "erreurs": [
     {
      "reponse": "aigu",
      "type": "vocabulaire"
     },
     {
      "reponse": "droit",
      "type": "vocabulaire"
     },
     {
      "reponse": "plat",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Compare 120° à 90° et à 180°."
    ],
    "correction": "120° est entre 90° et 180° : l'angle est obtus."
   },
   {
    "enonce": "Un angle de 35° est…",
    "reponses": [
     "aigu"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Nature d'un angle",
    "source": "cahier",
    "choix": [
     "droit",
     "plat",
     "aigu",
     "obtus"
    ],
    "erreurs": [
     {
      "reponse": "obtus",
      "type": "vocabulaire"
     },
     {
      "reponse": "droit",
      "type": "vocabulaire"
     },
     {
      "reponse": "plat",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Est-il plus petit qu'un angle droit ?"
    ],
    "correction": "35° est plus petit que 90° : l'angle est aigu."
   },
   {
    "enonce": "Combien de degrés mesure un angle droit ?",
    "reponses": [
     "90"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Angle droit",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "180",
      "type": "vocabulaire"
     },
     {
      "reponse": "100",
      "type": "vocabulaire"
     },
     {
      "reponse": "45",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "C'est l'angle de l'équerre."
    ],
    "correction": "Un angle droit mesure 90°."
   },
   {
    "enonce": "Combien de degrés mesure un angle plat ?",
    "reponses": [
     "180"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Angle plat",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "90",
      "type": "vocabulaire"
     },
     {
      "reponse": "360",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Un angle plat vaut deux angles droits."
    ],
    "correction": "2 × 90° = 180°."
   },
   {
    "enonce": "Dans l'angle xOy, le point O s'appelle…",
    "reponses": [
     "le sommet"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vocabulaire",
    "source": "cahier",
    "choix": [
     "le sommet",
     "la bissectrice",
     "le côté",
     "la mesure"
    ],
    "erreurs": [
     {
      "reponse": "le côté",
      "type": "vocabulaire"
     },
     {
      "reponse": "la bissectrice",
      "type": "vocabulaire"
     },
     {
      "reponse": "la mesure",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Les deux demi-droites partent de ce point."
    ],
    "correction": "O est le sommet ; [Ox) et [Oy) sont les côtés."
   },
   {
    "enonce": "Dans l'angle noté ABC (chapeau sur B), quel est le sommet ?",
    "reponses": [
     "B"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Notation",
    "source": "cahier",
    "choix": [
     "C",
     "B",
     "A"
    ],
    "erreurs": [
     {
      "reponse": "A",
      "type": "notation_figure"
     },
     {
      "reponse": "C",
      "type": "notation_figure"
     }
    ],
    "indices": [
     "Le sommet est toujours la lettre du milieu."
    ],
    "correction": "Dans ABC, le sommet est B."
   },
   {
    "enonce": "Vrai ou faux : un angle de 90° est un angle aigu.",
    "reponses": [
     "Faux"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Vrai",
     "Faux"
    ],
    "erreurs": [
     {
      "reponse": "Vrai",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Un angle aigu est plus petit que l'angle droit."
    ],
    "correction": "Faux : un angle de 90° est un angle droit."
   },
   {
    "enonce": "La bissectrice d'un angle est la demi-droite qui…",
    "reponses": [
     "partage l'angle en deux angles égaux"
    ],
    "niveau": 2,
    "rubrique": "Cours",
    "competence": "Bissectrice",
    "source": "cahier",
    "choix": [
     "passe par le milieu d'un côté",
     "est perpendiculaire à un côté",
     "partage l'angle en deux angles égaux",
     "prolonge un côté"
    ],
    "erreurs": [
     {
      "reponse": "est perpendiculaire à un côté",
      "type": "vocabulaire"
     },
     {
      "reponse": "passe par le milieu d'un côté",
      "type": "vocabulaire"
     },
     {
      "reponse": "prolonge un côté",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "« Bi » veut dire deux."
    ],
    "correction": "La bissectrice part du sommet et coupe l'angle en deux angles de même mesure."
   },
   {
    "enonce": "Un angle mesure 70°. Sa bissectrice le partage en deux angles de combien de degrés ?",
    "reponses": [
     "35"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Bissectrice",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "140",
      "type": "operation"
     },
     {
      "reponse": "70",
      "type": "cours"
     }
    ],
    "indices": [
     "Deux angles égaux."
    ],
    "correction": "70 ÷ 2 = 35°."
   },
   {
    "enonce": "Deux angles adjacents forment un angle droit. L'un mesure 37°. Combien de degrés mesure l'autre ?",
    "reponses": [
     "53"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Angles adjacents",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "143",
      "type": "cours"
     },
     {
      "reponse": "63",
      "type": "soustraction"
     },
     {
      "reponse": "127",
      "type": "operation"
     }
    ],
    "indices": [
     "Leur somme vaut 90°."
    ],
    "correction": "90 − 37 = 53°."
   },
   {
    "enonce": "Deux angles adjacents forment un angle plat. L'un mesure 115°. Combien de degrés mesure l'autre ?",
    "reponses": [
     "65"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Angles adjacents",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "245",
      "type": "cours"
     },
     {
      "reponse": "75",
      "type": "soustraction"
     }
    ],
    "indices": [
     "Leur somme vaut 180°."
    ],
    "correction": "180 − 115 = 65°."
   },
   {
    "enonce": "Sur le rapporteur, le côté [Ox) est sur le 0 de la graduation extérieure et [Oy) passe par 40 sur cette même graduation. Combien mesure l'angle xOy, en degrés ?",
    "reponses": [
     "40"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Rapporteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "140",
      "type": "angle_mesure"
     }
    ],
    "indices": [
     "On lit sur la graduation qui part de 0 sur le côté [Ox)."
    ],
    "correction": "On lit 40 sur la graduation qui commence à 0 : l'angle mesure 40°."
   },
   {
    "enonce": "À 3 h précises, quel angle forment les deux aiguilles d'une montre, en degrés ?",
    "reponses": [
     "90"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Angles et horloge",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "lecture"
     },
     {
      "reponse": "180",
      "type": "angle_mesure"
     },
     {
      "reponse": "30",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Un tour complet fait 360° pour 12 heures."
    ],
    "correction": "360 ÷ 12 = 30° par heure ; 3 × 30 = 90°."
   },
   {
    "enonce": "Une galette est partagée en parts égales ; chaque part forme un angle de 45° au centre. Combien y a-t-il de parts ?",
    "reponses": [
     "8"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Angles au centre",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4",
      "type": "angle_mesure"
     },
     {
      "reponse": "2",
      "type": "angle_mesure"
     }
    ],
    "indices": [
     "Un tour complet mesure 360°."
    ],
    "correction": "360 ÷ 45 = 8 parts."
   },
   {
    "enonce": "Un portail s'ouvre de 35°, puis encore de 50°. De combien de degrés est-il ouvert en tout ?",
    "reponses": [
     "85"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Angles adjacents",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "15",
      "type": "operation"
     }
    ],
    "indices": [
     "Les deux angles sont adjacents."
    ],
    "correction": "35 + 50 = 85°."
   },
   {
    "enonce": "Un angle de 180° est…",
    "reponses": [
     "plat"
    ],
    "niveau": 3,
    "rubrique": "Cours",
    "competence": "Nature d'un angle",
    "source": "cahier",
    "choix": [
     "plat",
     "droit",
     "nul",
     "obtus"
    ],
    "erreurs": [
     {
      "reponse": "obtus",
      "type": "vocabulaire"
     },
     {
      "reponse": "droit",
      "type": "vocabulaire"
     },
     {
      "reponse": "nul",
      "type": "vocabulaire"
     }
    ],
    "indices": [
     "Ses deux côtés sont dans le prolongement l'un de l'autre."
    ],
    "correction": "Un angle de 180° est un angle plat."
   }
  ]
 },
 "3e": {
  "Nombres réels": [
   {
    "enonce": "Le nombre −3 appartient à…",
    "reponses": [
     "ℤ mais pas à ℕ"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Ensembles de nombres",
    "source": "cahier",
    "choix": [
     "ℕ",
     "aucun de ces ensembles",
     "ℤ mais pas à ℕ"
    ],
    "erreurs": [
     {
      "reponse": "ℕ",
      "type": "cours"
     },
     {
      "reponse": "aucun de ces ensembles",
      "type": "cours"
     }
    ],
    "indices": [
     "ℕ ne contient que les entiers positifs."
    ],
    "correction": "−3 est un entier relatif négatif : il est dans ℤ, pas dans ℕ.",
    "notion": "relatifs"
   },
   {
    "enonce": "Le nombre √2 est…",
    "reponses": [
     "irrationnel"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Ensembles de nombres",
    "source": "cahier",
    "choix": [
     "irrationnel",
     "entier",
     "décimal",
     "rationnel"
    ],
    "erreurs": [
     {
      "reponse": "décimal",
      "type": "cours"
     },
     {
      "reponse": "rationnel",
      "type": "cours"
     },
     {
      "reponse": "entier",
      "type": "cours"
     }
    ],
    "indices": [
     "√2 ne peut pas s'écrire comme une fraction."
    ],
    "correction": "√2 ≈ 1,41421… n'est pas rationnel : il est irrationnel.",
    "notion": "relatifs"
   },
   {
    "enonce": "Le nombre 1/3 appartient à…",
    "reponses": [
     "ℚ mais pas à 𝔻"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Ensembles de nombres",
    "source": "cahier",
    "choix": [
     "ℚ mais pas à 𝔻",
     "𝔻",
     "ℤ",
     "ℕ"
    ],
    "erreurs": [
     {
      "reponse": "𝔻",
      "type": "cours"
     },
     {
      "reponse": "ℤ",
      "type": "cours"
     },
     {
      "reponse": "ℕ",
      "type": "cours"
     }
    ],
    "indices": [
     "1/3 = 0,333… a-t-il un nombre fini de décimales ?"
    ],
    "correction": "1/3 est une fraction (ℚ), mais son écriture décimale ne s'arrête pas : il n'est pas décimal.",
    "notion": "fractions"
   },
   {
    "enonce": "L'ensemble des réels x tels que 2 ≤ x < 5 est…",
    "reponses": [
     "[2 ; 5["
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Intervalles",
    "source": "cahier",
    "choix": [
     "[2 ; 5]",
     "]2 ; 5]",
     "]2 ; 5[",
     "[2 ; 5["
    ],
    "erreurs": [
     {
      "reponse": "]2 ; 5]",
      "type": "intervalle"
     },
     {
      "reponse": "[2 ; 5]",
      "type": "intervalle"
     },
     {
      "reponse": "]2 ; 5[",
      "type": "intervalle"
     }
    ],
    "indices": [
     "2 est compris, 5 ne l'est pas."
    ],
    "correction": "Crochet tourné vers l'intérieur quand la borne est comprise : [2 ; 5[.",
    "notion": "relatifs"
   },
   {
    "enonce": "L'ensemble des réels x tels que x > −1 est…",
    "reponses": [
     "]−1 ; +∞["
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Intervalles",
    "source": "cahier",
    "choix": [
     "[−1 ; +∞[",
     "]−1 ; +∞[",
     "]−∞ ; −1[",
     "[−1 ; +∞]"
    ],
    "erreurs": [
     {
      "reponse": "[−1 ; +∞[",
      "type": "intervalle"
     },
     {
      "reponse": "]−∞ ; −1[",
      "type": "ordre"
     },
     {
      "reponse": "[−1 ; +∞]",
      "type": "intervalle"
     }
    ],
    "indices": [
     "−1 n'est pas compris ; du côté de l'infini, le crochet est toujours ouvert."
    ],
    "correction": "x > −1 : ]−1 ; +∞[.",
    "notion": "relatifs"
   },
   {
    "enonce": "Calcule |−9|.",
    "reponses": [
     "9"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Valeur absolue",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-9",
      "type": "valeur_absolue"
     },
     {
      "reponse": "0",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "La valeur absolue est une distance à zéro."
    ],
    "correction": "|−9| = 9.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "Vrai ou faux : la valeur absolue d'un nombre est toujours positive ou nulle.",
    "reponses": [
     "Vrai"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Faux",
     "Vrai"
    ],
    "erreurs": [
     {
      "reponse": "Faux",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "Une distance peut-elle être négative ?"
    ],
    "correction": "Vrai : |x| est une distance, donc |x| ≥ 0.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "Calcule |3 − 8|.",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Valeur absolue",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-5",
      "type": "valeur_absolue"
     },
     {
      "reponse": "11",
      "type": "operation"
     }
    ],
    "indices": [
     "Calcule d'abord 3 − 8."
    ],
    "correction": "3 − 8 = −5 et |−5| = 5.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "Calcule |−7| + |3|.",
    "reponses": [
     "10"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Valeur absolue",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-4",
      "type": "valeur_absolue"
     },
     {
      "reponse": "4",
      "type": "valeur_absolue"
     },
     {
      "reponse": "-10",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "|−7| = 7."
    ],
    "correction": "7 + 3 = 10.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "Quelle est la distance entre les réels −4 et 3 ?",
    "reponses": [
     "7"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Distance de deux réels",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "signe"
     },
     {
      "reponse": "-7",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "Distance = |b − a|."
    ],
    "correction": "|3 − (−4)| = |7| = 7.",
    "notion": "relatifs"
   },
   {
    "enonce": "Combien de solutions a l'équation |x| = 5 ?",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Équation |x| = a",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "oubli_solution"
     },
     {
      "reponse": "0",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "Quels nombres sont à la distance 5 de zéro ?"
    ],
    "correction": "x = 5 ou x = −5 : deux solutions.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "Les solutions de |x − 2| = 3 sont…",
    "reponses": [
     "−1 et 5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Équation |x − a| = r",
    "source": "cahier",
    "choix": [
     "−1 et 5",
     "5 seulement",
     "−5 et 1",
     "1 et 5"
    ],
    "erreurs": [
     {
      "reponse": "5 seulement",
      "type": "oubli_solution"
     },
     {
      "reponse": "1 et 5",
      "type": "signe"
     },
     {
      "reponse": "−5 et 1",
      "type": "signe"
     }
    ],
    "indices": [
     "Cherche les nombres à la distance 3 de 2."
    ],
    "correction": "2 + 3 = 5 et 2 − 3 = −1.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "[1 ; 6] ∩ [4 ; 9] est égal à…",
    "reponses": [
     "[4 ; 6]"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Intersection d'intervalles",
    "source": "cahier",
    "choix": [
     "[4 ; 6]",
     "[1 ; 9]",
     "[1 ; 4]",
     "∅"
    ],
    "erreurs": [
     {
      "reponse": "[1 ; 9]",
      "type": "intersection"
     },
     {
      "reponse": "∅",
      "type": "intersection"
     },
     {
      "reponse": "[1 ; 4]",
      "type": "intersection"
     }
    ],
    "indices": [
     "L'intersection contient les nombres communs aux deux intervalles."
    ],
    "correction": "Les nombres à la fois entre 1 et 6 et entre 4 et 9 : [4 ; 6].",
    "notion": "relatifs"
   },
   {
    "enonce": "[1 ; 6] ∪ [4 ; 9] est égal à…",
    "reponses": [
     "[1 ; 9]"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Réunion d'intervalles",
    "source": "cahier",
    "choix": [
     "[6 ; 9]",
     "[4 ; 6]",
     "[1 ; 9]",
     "[1 ; 4]"
    ],
    "erreurs": [
     {
      "reponse": "[4 ; 6]",
      "type": "intersection"
     },
     {
      "reponse": "[1 ; 4]",
      "type": "intersection"
     },
     {
      "reponse": "[6 ; 9]",
      "type": "intersection"
     }
    ],
    "indices": [
     "La réunion rassemble les deux intervalles."
    ],
    "correction": "De 1 jusqu'à 9 : [1 ; 9].",
    "notion": "relatifs"
   },
   {
    "enonce": "On sait que 2 < x < 3. Un encadrement de x + 5 est…",
    "reponses": [
     "7 < x + 5 < 8"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Encadrement",
    "source": "cahier",
    "choix": [
     "10 < x + 5 < 15",
     "7 < x + 5 < 8",
     "2 < x + 5 < 3"
    ],
    "erreurs": [
     {
      "reponse": "2 < x + 5 < 3",
      "type": "oubli_etape"
     },
     {
      "reponse": "10 < x + 5 < 15",
      "type": "operation"
     }
    ],
    "indices": [
     "On ajoute 5 à chaque membre."
    ],
    "correction": "2 + 5 < x + 5 < 3 + 5, soit 7 < x + 5 < 8.",
    "notion": "relatifs"
   },
   {
    "enonce": "On sait que 1 ≤ x ≤ 3. Un encadrement de −2x est…",
    "reponses": [
     "−6 ≤ −2x ≤ −2"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Encadrement",
    "source": "cahier",
    "choix": [
     "2 ≤ −2x ≤ 6",
     "−1 ≤ −2x ≤ 1",
     "−2 ≤ −2x ≤ −6",
     "−6 ≤ −2x ≤ −2"
    ],
    "erreurs": [
     {
      "reponse": "−2 ≤ −2x ≤ −6",
      "type": "ordre"
     },
     {
      "reponse": "2 ≤ −2x ≤ 6",
      "type": "signe"
     },
     {
      "reponse": "−1 ≤ −2x ≤ 1",
      "type": "operation"
     }
    ],
    "indices": [
     "Multiplier par un nombre négatif change le sens des inégalités."
    ],
    "correction": "−2 × 3 = −6 et −2 × 1 = −2, l'ordre s'inverse : −6 ≤ −2x ≤ −2.",
    "notion": "relatifs"
   },
   {
    "enonce": "L'ensemble des réels x tels que |x| ≤ 4 est…",
    "reponses": [
     "[−4 ; 4]"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Inéquation avec valeur absolue",
    "source": "cahier",
    "choix": [
     "]−∞ ; 4]",
     "[−4 ; 4]",
     "[4 ; +∞[",
     "[0 ; 4]"
    ],
    "erreurs": [
     {
      "reponse": "[0 ; 4]",
      "type": "valeur_absolue"
     },
     {
      "reponse": "]−∞ ; 4]",
      "type": "valeur_absolue"
     },
     {
      "reponse": "[4 ; +∞[",
      "type": "ordre"
     }
    ],
    "indices": [
     "Les nombres à moins de 4 de zéro."
    ],
    "correction": "|x| ≤ 4 équivaut à −4 ≤ x ≤ 4.",
    "notion": "valeur_absolue"
   },
   {
    "enonce": "√2 ≈ 1,41421. Donne l'arrondi de √2 au centième.",
    "reponses": [
     "1,41"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Arrondi",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1,42",
      "type": "arrondi"
     },
     {
      "reponse": "1,4",
      "type": "arrondi"
     }
    ],
    "indices": [
     "Regarde le chiffre des millièmes."
    ],
    "correction": "Le chiffre des millièmes est 4 (moins de 5) : 1,41.",
    "notion": "relatifs"
   },
   {
    "enonce": "La température d'un congélateur passe de −18 °C à 4 °C. De combien de degrés a-t-elle augmenté ?",
    "reponses": [
     "22"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Distance de deux réels",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "14",
      "type": "signe"
     },
     {
      "reponse": "-22",
      "type": "valeur_absolue"
     }
    ],
    "indices": [
     "Calcule 4 − (−18)."
    ],
    "correction": "4 − (−18) = 4 + 18 = 22 °C.",
    "notion": "relatifs"
   },
   {
    "enonce": "Le prix d'un pagne est compris entre 2 500 F et 3 000 F. Quel est le prix maximal de 4 pagnes, en F ?",
    "reponses": [
     "12000"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Encadrement",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3000",
      "type": "oubli_etape"
     },
     {
      "reponse": "7000",
      "type": "operation"
     }
    ],
    "indices": [
     "Multiplie chaque borne par 4."
    ],
    "correction": "4 × 2 500 ≤ prix ≤ 4 × 3 000 : au plus 12 000 F.",
    "notion": "relatifs"
   }
  ],
  "Produit d'un vecteur par un réel": [
   {
    "enonce": "Un vecteur non nul est défini par…",
    "reponses": [
     "une direction, un sens et une longueur"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vecteurs",
    "source": "cahier",
    "choix": [
     "une direction, un sens et une longueur",
     "une longueur seulement",
     "deux points quelconques",
     "une origine seulement"
    ],
    "erreurs": [
     {
      "reponse": "une origine seulement",
      "type": "cours"
     },
     {
      "reponse": "une longueur seulement",
      "type": "cours"
     },
     {
      "reponse": "deux points quelconques",
      "type": "cours"
     }
    ],
    "indices": [
     "Pense à une flèche."
    ],
    "correction": "Un vecteur a une direction, un sens et une longueur (sa norme)."
   },
   {
    "enonce": "Si k > 0, le vecteur k·u a…",
    "reponses": [
     "la même direction et le même sens que u"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Produit par un réel",
    "source": "cahier",
    "choix": [
     "une direction perpendiculaire à u",
     "la même direction et le même sens que u",
     "le sens contraire de u"
    ],
    "erreurs": [
     {
      "reponse": "le sens contraire de u",
      "type": "signe"
     },
     {
      "reponse": "une direction perpendiculaire à u",
      "type": "vecteur"
     }
    ],
    "indices": [
     "k est positif."
    ],
    "correction": "Pour k > 0, k·u a la même direction et le même sens que u."
   },
   {
    "enonce": "Le vecteur −u a…",
    "reponses": [
     "la même direction, le sens contraire et la même longueur que u"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vecteur opposé",
    "source": "cahier",
    "choix": [
     "une longueur nulle",
     "la même direction et le même sens que u",
     "la même direction, le sens contraire et la même longueur que u"
    ],
    "erreurs": [
     {
      "reponse": "la même direction et le même sens que u",
      "type": "signe"
     },
     {
      "reponse": "une longueur nulle",
      "type": "cours"
     }
    ],
    "indices": [
     "− change seulement le sens."
    ],
    "correction": "−u a la même direction et la même longueur que u, mais le sens contraire."
   },
   {
    "enonce": "Le vecteur u a pour norme 4. Quelle est la norme de 3u ?",
    "reponses": [
     "12"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Norme",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "7",
      "type": "operation"
     },
     {
      "reponse": "4",
      "type": "cours"
     }
    ],
    "indices": [
     "La norme est multipliée par 3."
    ],
    "correction": "‖3u‖ = 3 × 4 = 12."
   },
   {
    "enonce": "Le vecteur u a pour norme 4. Quelle est la norme de −3u ?",
    "reponses": [
     "12"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Norme",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-12",
      "type": "signe"
     },
     {
      "reponse": "7",
      "type": "operation"
     }
    ],
    "indices": [
     "Une longueur est toujours positive."
    ],
    "correction": "‖−3u‖ = |−3| × 4 = 12."
   },
   {
    "enonce": "Vrai ou faux : 0·u est le vecteur nul.",
    "reponses": [
     "Vrai"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Vrai",
     "Faux"
    ],
    "erreurs": [
     {
      "reponse": "Faux",
      "type": "cours"
     }
    ],
    "indices": [
     "Que vaut une longueur multipliée par 0 ?"
    ],
    "correction": "Vrai : 0·u = 0 (vecteur nul)."
   },
   {
    "enonce": "Deux vecteurs non nuls u et v sont colinéaires lorsque…",
    "reponses": [
     "il existe un réel k tel que v = k·u"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Colinéarité",
    "source": "cahier",
    "choix": [
     "ils ont la même origine",
     "ils ont la même norme",
     "il existe un réel k tel que v = k·u",
     "ils sont perpendiculaires"
    ],
    "erreurs": [
     {
      "reponse": "ils ont la même norme",
      "type": "vecteur"
     },
     {
      "reponse": "ils sont perpendiculaires",
      "type": "vecteur"
     },
     {
      "reponse": "ils ont la même origine",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Colinéaires veut dire de même direction."
    ],
    "correction": "u et v sont colinéaires s'il existe k tel que v = k·u."
   },
   {
    "enonce": "I est le milieu de [AB]. On a AB→ = k·AI→. Que vaut k ?",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Milieu",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1/2",
      "type": "inversion"
     },
     {
      "reponse": "-2",
      "type": "signe"
     }
    ],
    "indices": [
     "AI est la moitié de AB, dans le même sens."
    ],
    "correction": "AB→ = 2·AI→, donc k = 2."
   },
   {
    "enonce": "I est le milieu de [AB]. On a AI→ = k·BA→. Que vaut k ?",
    "reponses": [
     "-1/2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Milieu",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1/2",
      "type": "signe"
     },
     {
      "reponse": "-2",
      "type": "inversion"
     },
     {
      "reponse": "2",
      "type": "inversion"
     }
    ],
    "indices": [
     "AI→ et BA→ sont de sens contraires."
    ],
    "correction": "AI→ = ½·AB→ = −½·BA→, donc k = −1/2."
   },
   {
    "enonce": "AB→ + BC→ est égal à…",
    "reponses": [
     "AC→"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Relation de Chasles",
    "source": "cahier",
    "choix": [
     "AC→",
     "CA→",
     "AB→",
     "BB→"
    ],
    "erreurs": [
     {
      "reponse": "CA→",
      "type": "vecteur"
     },
     {
      "reponse": "BB→",
      "type": "vecteur"
     },
     {
      "reponse": "AB→",
      "type": "vecteur"
     }
    ],
    "indices": [
     "On enchaîne les deux déplacements."
    ],
    "correction": "Relation de Chasles : AB→ + BC→ = AC→."
   },
   {
    "enonce": "2u + 3u est égal à…",
    "reponses": [
     "5u"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul vectoriel",
    "source": "cahier",
    "choix": [
     "5u",
     "6u",
     "u",
     "5u²"
    ],
    "erreurs": [
     {
      "reponse": "6u",
      "type": "operation"
     },
     {
      "reponse": "5u²",
      "type": "operation"
     },
     {
      "reponse": "u",
      "type": "operation"
     }
    ],
    "indices": [
     "On additionne les coefficients."
    ],
    "correction": "(2 + 3)u = 5u."
   },
   {
    "enonce": "3(u + v) est égal à…",
    "reponses": [
     "3u + 3v"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul vectoriel",
    "source": "cahier",
    "choix": [
     "6uv",
     "u + 3v",
     "3u + 3v",
     "3u + v"
    ],
    "erreurs": [
     {
      "reponse": "3u + v",
      "type": "distributivite"
     },
     {
      "reponse": "u + 3v",
      "type": "distributivite"
     },
     {
      "reponse": "6uv",
      "type": "operation"
     }
    ],
    "indices": [
     "3 multiplie chaque vecteur."
    ],
    "correction": "3(u + v) = 3u + 3v."
   },
   {
    "enonce": "4u − 6u est égal à…",
    "reponses": [
     "−2u"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul vectoriel",
    "source": "cahier",
    "choix": [
     "10u",
     "−10u",
     "−2u",
     "2u"
    ],
    "erreurs": [
     {
      "reponse": "2u",
      "type": "signe"
     },
     {
      "reponse": "−10u",
      "type": "signe"
     },
     {
      "reponse": "10u",
      "type": "signe"
     }
    ],
    "indices": [
     "Calcule 4 − 6."
    ],
    "correction": "(4 − 6)u = −2u."
   },
   {
    "enonce": "Si v = −2u, alors u et v sont…",
    "reponses": [
     "colinéaires de sens contraires"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Colinéarité",
    "source": "cahier",
    "choix": [
     "non colinéaires",
     "orthogonaux",
     "colinéaires de sens contraires",
     "colinéaires de même sens"
    ],
    "erreurs": [
     {
      "reponse": "colinéaires de même sens",
      "type": "signe"
     },
     {
      "reponse": "non colinéaires",
      "type": "vecteur"
     },
     {
      "reponse": "orthogonaux",
      "type": "vecteur"
     }
    ],
    "indices": [
     "−2 est négatif."
    ],
    "correction": "v = −2u : même direction, sens contraire."
   },
   {
    "enonce": "AC→ = 3·AB→. Que peut-on dire des points A, B et C ?",
    "reponses": [
     "ils sont alignés"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Alignement",
    "source": "cahier",
    "choix": [
     "ils sont alignés",
     "B est le milieu de [AC]",
     "ils forment un triangle quelconque",
     "ABC est un triangle rectangle"
    ],
    "erreurs": [
     {
      "reponse": "ABC est un triangle rectangle",
      "type": "vecteur"
     },
     {
      "reponse": "B est le milieu de [AC]",
      "type": "vecteur"
     },
     {
      "reponse": "ils forment un triangle quelconque",
      "type": "vecteur"
     }
    ],
    "indices": [
     "AB→ et AC→ sont colinéaires et ont un point commun."
    ],
    "correction": "Vecteurs colinéaires avec le point A en commun : A, B et C sont alignés."
   },
   {
    "enonce": "AC→ = 3·AB→ et AB = 2 cm. Combien mesure AC, en cm ?",
    "reponses": [
     "6"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Alignement",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "operation"
     },
     {
      "reponse": "2/3",
      "type": "inversion"
     }
    ],
    "indices": [
     "La longueur est multipliée par 3."
    ],
    "correction": "AC = 3 × 2 = 6 cm."
   },
   {
    "enonce": "I est le milieu de [AB]. IA→ + IB→ est égal à…",
    "reponses": [
     "le vecteur nul"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Milieu",
    "source": "cahier",
    "choix": [
     "2·IA→",
     "AB→",
     "BA→",
     "le vecteur nul"
    ],
    "erreurs": [
     {
      "reponse": "AB→",
      "type": "vecteur"
     },
     {
      "reponse": "2·IA→",
      "type": "signe"
     },
     {
      "reponse": "BA→",
      "type": "vecteur"
     }
    ],
    "indices": [
     "IA→ et IB→ sont opposés."
    ],
    "correction": "IA→ = −IB→, donc IA→ + IB→ = 0→."
   },
   {
    "enonce": "G est le centre de gravité du triangle ABC et M le milieu de [BC] : AG→ = ⅔·AM→. Si AM = 9 cm, combien mesure AG, en cm ?",
    "reponses": [
     "6"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Centre de gravité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "inversion"
     },
     {
      "reponse": "4,5",
      "type": "cours"
     }
    ],
    "indices": [
     "Calcule les deux tiers de 9."
    ],
    "correction": "AG = ⅔ × 9 = 6 cm."
   },
   {
    "enonce": "Sur une carte, le vecteur u représente un déplacement de 3 km vers l'est. Quelle distance représente le vecteur −2u, en km ?",
    "reponses": [
     "6"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Déplacement",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-6",
      "type": "signe"
     },
     {
      "reponse": "1",
      "type": "operation"
     }
    ],
    "indices": [
     "La distance est la norme : elle est positive."
    ],
    "correction": "‖−2u‖ = 2 × 3 = 6 km (vers l'ouest)."
   }
  ],
  "Coordonnées d'un vecteur": [
   {
    "enonce": "A(xA ; yA) et B(xB ; yB). Les coordonnées de AB→ sont…",
    "reponses": [
     "(xB − xA ; yB − yA)"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Coordonnées d'un vecteur",
    "source": "cahier",
    "choix": [
     "(xB − xA ; yB − yA)",
     "(xA − xB ; yA − yB)",
     "(xB − yB ; xA − yA)",
     "(xA + xB ; yA + yB)"
    ],
    "erreurs": [
     {
      "reponse": "(xA − xB ; yA − yB)",
      "type": "vecteur"
     },
     {
      "reponse": "(xA + xB ; yA + yB)",
      "type": "vecteur"
     },
     {
      "reponse": "(xB − yB ; xA − yA)",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Extrémité moins origine."
    ],
    "correction": "AB→(xB − xA ; yB − yA)."
   },
   {
    "enonce": "A(1 ; 2) et B(4 ; 7). Les coordonnées de AB→ sont…",
    "reponses": [
     "(3 ; 5)"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Coordonnées d'un vecteur",
    "source": "cahier",
    "choix": [
     "(2,5 ; 4,5)",
     "(3 ; 5)",
     "(5 ; 9)",
     "(−3 ; −5)"
    ],
    "erreurs": [
     {
      "reponse": "(−3 ; −5)",
      "type": "vecteur"
     },
     {
      "reponse": "(5 ; 9)",
      "type": "operation"
     },
     {
      "reponse": "(2,5 ; 4,5)",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Extrémité moins origine."
    ],
    "correction": "(4 − 1 ; 7 − 2) = (3 ; 5)."
   },
   {
    "enonce": "A(−2 ; 5) et B(3 ; 1). Quelle est l'abscisse de AB→ ?",
    "reponses": [
     "5"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Coordonnées d'un vecteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "signe"
     },
     {
      "reponse": "-5",
      "type": "vecteur"
     }
    ],
    "indices": [
     "xB − xA = 3 − (−2)."
    ],
    "correction": "3 + 2 = 5."
   },
   {
    "enonce": "A(−2 ; 5) et B(3 ; 1). Quelle est l'ordonnée de AB→ ?",
    "reponses": [
     "-4"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Coordonnées d'un vecteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4",
      "type": "vecteur"
     },
     {
      "reponse": "6",
      "type": "signe"
     }
    ],
    "indices": [
     "yB − yA = 1 − 5."
    ],
    "correction": "1 − 5 = −4."
   },
   {
    "enonce": "Deux vecteurs sont égaux lorsque…",
    "reponses": [
     "ils ont les mêmes coordonnées"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vecteurs égaux",
    "source": "cahier",
    "choix": [
     "ils ont les mêmes coordonnées",
     "ils ont la même origine",
     "ils ont la même abscisse seulement"
    ],
    "erreurs": [
     {
      "reponse": "ils ont la même abscisse seulement",
      "type": "vecteur"
     },
     {
      "reponse": "ils ont la même origine",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Il faut la même abscisse et la même ordonnée."
    ],
    "correction": "u = v équivaut à : mêmes abscisses et mêmes ordonnées."
   },
   {
    "enonce": "u(2 ; −3) et v(−5 ; 4). Les coordonnées de u + v sont…",
    "reponses": [
     "(−3 ; 1)"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Somme de vecteurs",
    "source": "cahier",
    "choix": [
     "(−3 ; 1)",
     "(3 ; −1)",
     "(7 ; −7)",
     "(−10 ; −12)"
    ],
    "erreurs": [
     {
      "reponse": "(7 ; −7)",
      "type": "signe"
     },
     {
      "reponse": "(3 ; −1)",
      "type": "signe"
     },
     {
      "reponse": "(−10 ; −12)",
      "type": "operation"
     }
    ],
    "indices": [
     "Additionne les abscisses, puis les ordonnées."
    ],
    "correction": "2 + (−5) = −3 et −3 + 4 = 1."
   },
   {
    "enonce": "u(4 ; −1). Quelle est l'ordonnée de −2u ?",
    "reponses": [
     "2"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Produit par un réel",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-2",
      "type": "signe"
     },
     {
      "reponse": "-8",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Multiplie l'ordonnée par −2."
    ],
    "correction": "−2 × (−1) = 2."
   },
   {
    "enonce": "A(2 ; 6) et B(8 ; 2). Quelle est l'abscisse du milieu de [AB] ?",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Milieu",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "10",
      "type": "oubli_etape"
     },
     {
      "reponse": "3",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Moyenne des abscisses."
    ],
    "correction": "(2 + 8) ÷ 2 = 5."
   },
   {
    "enonce": "A(−4 ; 1) et B(2 ; 7). Quelle est l'ordonnée du milieu de [AB] ?",
    "reponses": [
     "4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Milieu",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "oubli_etape"
     },
     {
      "reponse": "3",
      "type": "vecteur"
     }
    ],
    "indices": [
     "Moyenne des ordonnées."
    ],
    "correction": "(1 + 7) ÷ 2 = 4."
   },
   {
    "enonce": "A(1 ; 3) et u(2 ; −5). Le point B est tel que AB→ = u. Quelle est l'abscisse de B ?",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Point défini par un vecteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-1",
      "type": "vecteur"
     },
     {
      "reponse": "2",
      "type": "lecture"
     }
    ],
    "indices": [
     "xB = xA + 2."
    ],
    "correction": "1 + 2 = 3."
   },
   {
    "enonce": "A(1 ; 3) et u(2 ; −5). AB→ = u. Quelle est l'ordonnée de B ?",
    "reponses": [
     "-2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Point défini par un vecteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "signe"
     },
     {
      "reponse": "-8",
      "type": "vecteur"
     }
    ],
    "indices": [
     "yB = yA + (−5)."
    ],
    "correction": "3 − 5 = −2."
   },
   {
    "enonce": "u(2 ; 3) et v(6 ; y) sont colinéaires. Que vaut y ?",
    "reponses": [
     "9"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Colinéarité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "7",
      "type": "operation"
     },
     {
      "reponse": "4",
      "type": "inversion"
     }
    ],
    "indices": [
     "v = 3u, puisque 6 = 3 × 2."
    ],
    "correction": "y = 3 × 3 = 9 (ou 2y − 18 = 0)."
   },
   {
    "enonce": "Lequel de ces vecteurs est colinéaire à u(1 ; −2) ?",
    "reponses": [
     "(−3 ; 6)"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Colinéarité",
    "source": "cahier",
    "choix": [
     "(−2 ; −4)",
     "(2 ; 1)",
     "(3 ; 6)",
     "(−3 ; 6)"
    ],
    "erreurs": [
     {
      "reponse": "(3 ; 6)",
      "type": "signe"
     },
     {
      "reponse": "(2 ; 1)",
      "type": "vecteur"
     },
     {
      "reponse": "(−2 ; −4)",
      "type": "signe"
     }
    ],
    "indices": [
     "Cherche k tel que (x ; y) = k(1 ; −2)."
    ],
    "correction": "(−3 ; 6) = −3 × (1 ; −2)."
   },
   {
    "enonce": "u(1 ; 2) et v(3 ; −1). Quelle est l'abscisse de 2u − v ?",
    "reponses": [
     "-1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Combinaison linéaire",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "signe"
     },
     {
      "reponse": "7",
      "type": "signe"
     }
    ],
    "indices": [
     "2 × 1 − 3."
    ],
    "correction": "2 − 3 = −1."
   },
   {
    "enonce": "Calcule le déterminant de u(3 ; 2) et v(4 ; 5), c'est-à-dire xy' − yx'.",
    "reponses": [
     "7"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Déterminant",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "23",
      "type": "signe"
     },
     {
      "reponse": "-7",
      "type": "inversion"
     }
    ],
    "indices": [
     "3 × 5 − 2 × 4."
    ],
    "correction": "15 − 8 = 7."
   },
   {
    "enonce": "A(0 ; 0), B(4 ; 1) et C(5 ; 4). ABCD est un parallélogramme. Quelle est l'abscisse de D ?",
    "reponses": [
     "1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Parallélogramme",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "vecteur"
     },
     {
      "reponse": "-1",
      "type": "signe"
     }
    ],
    "indices": [
     "ABCD parallélogramme ⇔ AB→ = DC→."
    ],
    "correction": "D = C − AB→ = (5 − 4 ; 4 − 1) = (1 ; 3)."
   },
   {
    "enonce": "A(0 ; 0), B(4 ; 1) et C(5 ; 4). ABCD est un parallélogramme. Quelle est l'ordonnée de D ?",
    "reponses": [
     "3"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Parallélogramme",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "vecteur"
     },
     {
      "reponse": "-3",
      "type": "signe"
     }
    ],
    "indices": [
     "AB→ = DC→."
    ],
    "correction": "D(1 ; 3)."
   },
   {
    "enonce": "A(1 ; 1), B(3 ; 5) et C(4 ; y). Pour quelle valeur de y les trois points sont-ils alignés ?",
    "reponses": [
     "7"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Alignement",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "vecteur"
     },
     {
      "reponse": "6",
      "type": "operation"
     }
    ],
    "indices": [
     "AB→(2 ; 4) et AC→(3 ; y − 1) doivent être colinéaires."
    ],
    "correction": "2(y − 1) − 4 × 3 = 0, donc y − 1 = 6 et y = 7."
   },
   {
    "enonce": "Un élève part de l'école, fait 300 m vers l'est puis 400 m vers le nord. À quelle distance de l'école se trouve-t-il, en m ?",
    "reponses": [
     "500"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Norme d'un vecteur",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "700",
      "type": "operation"
     },
     {
      "reponse": "250000",
      "type": "racine"
     }
    ],
    "indices": [
     "Le déplacement est le vecteur (300 ; 400) : calcule sa norme."
    ],
    "correction": "√(300² + 400²) = √250 000 = 500 m."
   }
  ],
  "Racines carrées": [
   {
    "enonce": "Calcule √81.",
    "reponses": [
     "9"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Définition",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "40,5",
      "type": "racine"
     },
     {
      "reponse": "6561",
      "type": "racine"
     }
    ],
    "indices": [
     "Quel nombre positif a pour carré 81 ?"
    ],
    "correction": "9 × 9 = 81, donc √81 = 9.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Calcule √0,25.",
    "reponses": [
     "0,5"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Définition",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0,05",
      "type": "virgule"
     },
     {
      "reponse": "0,125",
      "type": "racine"
     }
    ],
    "indices": [
     "0,5 × 0,5 = ?"
    ],
    "correction": "0,5² = 0,25, donc √0,25 = 0,5.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "√a existe seulement si…",
    "reponses": [
     "a ≥ 0"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Définition",
    "source": "cahier",
    "choix": [
     "a > 1",
     "a est un carré parfait",
     "a ≤ 0",
     "a ≥ 0"
    ],
    "erreurs": [
     {
      "reponse": "a > 1",
      "type": "cours"
     },
     {
      "reponse": "a est un carré parfait",
      "type": "cours"
     },
     {
      "reponse": "a ≤ 0",
      "type": "signe"
     }
    ],
    "indices": [
     "Un carré peut-il être négatif ?"
    ],
    "correction": "On ne calcule √a que pour a positif ou nul.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Vrai ou faux : √(9 + 16) = √9 + √16.",
    "reponses": [
     "Faux"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vrai ou faux",
    "source": "cahier",
    "choix": [
     "Vrai",
     "Faux"
    ],
    "erreurs": [
     {
      "reponse": "Vrai",
      "type": "racine"
     }
    ],
    "indices": [
     "Calcule les deux membres."
    ],
    "correction": "Faux : √25 = 5, alors que √9 + √16 = 3 + 4 = 7.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Calcule (√7)².",
    "reponses": [
     "7"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Carré d'une racine",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "49",
      "type": "racine"
     },
     {
      "reponse": "14",
      "type": "puissance"
     }
    ],
    "indices": [
     "Le carré annule la racine."
    ],
    "correction": "(√7)² = 7.",
    "notion": "carres"
   },
   {
    "enonce": "Calcule √((−7)²).",
    "reponses": [
     "7"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Racine d'un carré",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-7",
      "type": "valeur_absolue"
     },
     {
      "reponse": "49",
      "type": "racine"
     }
    ],
    "indices": [
     "√(a²) = |a|."
    ],
    "correction": "(−7)² = 49 et √49 = 7.",
    "notion": "carres"
   },
   {
    "enonce": "Calcule √2 × √8.",
    "reponses": [
     "4"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Produit de racines",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "16",
      "type": "racine"
     }
    ],
    "indices": [
     "√a × √b = √(a × b)."
    ],
    "correction": "√(2 × 8) = √16 = 4.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "√50 est égal à…",
    "reponses": [
     "5√2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Simplification",
    "source": "cahier",
    "choix": [
     "25√2",
     "2√5",
     "5√2",
     "10√5"
    ],
    "erreurs": [
     {
      "reponse": "25√2",
      "type": "racine"
     },
     {
      "reponse": "2√5",
      "type": "racine"
     },
     {
      "reponse": "10√5",
      "type": "racine"
     }
    ],
    "indices": [
     "50 = 25 × 2."
    ],
    "correction": "√50 = √25 × √2 = 5√2.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "√12 est égal à…",
    "reponses": [
     "2√3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Simplification",
    "source": "cahier",
    "choix": [
     "4√3",
     "2√3",
     "6√2",
     "3√2"
    ],
    "erreurs": [
     {
      "reponse": "4√3",
      "type": "racine"
     },
     {
      "reponse": "3√2",
      "type": "racine"
     },
     {
      "reponse": "6√2",
      "type": "racine"
     }
    ],
    "indices": [
     "12 = 4 × 3."
    ],
    "correction": "√12 = √4 × √3 = 2√3.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "3√2 + 5√2 est égal à…",
    "reponses": [
     "8√2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Somme de radicaux",
    "source": "cahier",
    "choix": [
     "8√4",
     "15√2",
     "√16",
     "8√2"
    ],
    "erreurs": [
     {
      "reponse": "8√4",
      "type": "racine"
     },
     {
      "reponse": "15√2",
      "type": "operation"
     },
     {
      "reponse": "√16",
      "type": "racine"
     }
    ],
    "indices": [
     "On additionne comme 3x + 5x."
    ],
    "correction": "(3 + 5)√2 = 8√2.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "√18 + √8 est égal à…",
    "reponses": [
     "5√2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Simplification et somme",
    "source": "cahier",
    "choix": [
     "6√2",
     "5√4",
     "√26",
     "5√2"
    ],
    "erreurs": [
     {
      "reponse": "√26",
      "type": "racine"
     },
     {
      "reponse": "6√2",
      "type": "racine"
     },
     {
      "reponse": "5√4",
      "type": "racine"
     }
    ],
    "indices": [
     "Simplifie chaque racine d'abord."
    ],
    "correction": "√18 = 3√2 et √8 = 2√2 ; 3√2 + 2√2 = 5√2.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Calcule √(49/4) (nombre décimal ou fraction).",
    "reponses": [
     "3,5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Quotient",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "12,25",
      "type": "racine"
     },
     {
      "reponse": "24,5",
      "type": "racine"
     }
    ],
    "indices": [
     "√(a/b) = √a / √b."
    ],
    "correction": "√49 / √4 = 7/2 = 3,5.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Les solutions de x² = 16 sont…",
    "reponses": [
     "−4 et 4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Équation x² = a",
    "source": "cahier",
    "choix": [
     "8 et −8",
     "4 seulement",
     "256",
     "−4 et 4"
    ],
    "erreurs": [
     {
      "reponse": "4 seulement",
      "type": "oubli_solution"
     },
     {
      "reponse": "8 et −8",
      "type": "racine"
     },
     {
      "reponse": "256",
      "type": "racine"
     }
    ],
    "indices": [
     "Un nombre et son opposé ont le même carré."
    ],
    "correction": "4² = 16 et (−4)² = 16.",
    "notion": "carres"
   },
   {
    "enonce": "Les solutions de x² = −9 sont…",
    "reponses": [
     "aucune solution"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Équation x² = a",
    "source": "cahier",
    "choix": [
     "aucune solution",
     "3",
     "−3",
     "3 et −3"
    ],
    "erreurs": [
     {
      "reponse": "3 et −3",
      "type": "signe"
     },
     {
      "reponse": "−3",
      "type": "signe"
     },
     {
      "reponse": "3",
      "type": "signe"
     }
    ],
    "indices": [
     "Un carré peut-il être négatif ?"
    ],
    "correction": "Un carré est toujours positif ou nul : x² = −9 n'a pas de solution.",
    "notion": "carres"
   },
   {
    "enonce": "1/√2 est égal à…",
    "reponses": [
     "√2/2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Rendre un dénominateur rationnel",
    "source": "cahier",
    "choix": [
     "√2/2",
     "2/√2",
     "1/2",
     "√2"
    ],
    "erreurs": [
     {
      "reponse": "2/√2",
      "type": "racine"
     },
     {
      "reponse": "√2",
      "type": "racine"
     },
     {
      "reponse": "1/2",
      "type": "racine"
     }
    ],
    "indices": [
     "Multiplie le haut et le bas par √2."
    ],
    "correction": "1/√2 = √2/(√2 × √2) = √2/2.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "(√3 + 1)² est égal à…",
    "reponses": [
     "4 + 2√3"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Identités remarquables",
    "source": "cahier",
    "choix": [
     "4",
     "4 + √3",
     "4 + 2√3",
     "2 + 2√3"
    ],
    "erreurs": [
     {
      "reponse": "4",
      "type": "double_produit"
     },
     {
      "reponse": "4 + √3",
      "type": "double_produit"
     },
     {
      "reponse": "2 + 2√3",
      "type": "racine"
     }
    ],
    "indices": [
     "(a + b)² = a² + 2ab + b²."
    ],
    "correction": "3 + 2√3 + 1 = 4 + 2√3.",
    "notion": "carres"
   },
   {
    "enonce": "Calcule (√5 − 2)(√5 + 2).",
    "reponses": [
     "1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Identités remarquables",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "signe"
     },
     {
      "reponse": "3",
      "type": "racine"
     }
    ],
    "indices": [
     "(a − b)(a + b) = a² − b²."
    ],
    "correction": "(√5)² − 2² = 5 − 4 = 1.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "La diagonale d'un carré de côté 5 cm mesure…",
    "reponses": [
     "5√2 cm"
    ],
    "niveau": 3,
    "rubrique": "Géométrie",
    "competence": "Diagonale du carré",
    "source": "cahier",
    "choix": [
     "5√2 cm",
     "√10 cm",
     "10 cm",
     "25 cm"
    ],
    "erreurs": [
     {
      "reponse": "10 cm",
      "type": "operation"
     },
     {
      "reponse": "√10 cm",
      "type": "racine"
     },
     {
      "reponse": "25 cm",
      "type": "racine"
     }
    ],
    "indices": [
     "Pythagore dans le triangle formé par deux côtés et la diagonale."
    ],
    "correction": "d² = 5² + 5² = 50, donc d = √50 = 5√2 cm.",
    "notion": "racines_carrees"
   },
   {
    "enonce": "Un champ carré a une aire de 2 500 m². Quelle est la longueur de son côté, en m ?",
    "reponses": [
     "50"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Racine et aire",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "625",
      "type": "racine"
     },
     {
      "reponse": "1250",
      "type": "racine"
     }
    ],
    "indices": [
     "Côté = √aire."
    ],
    "correction": "√2 500 = 50 m.",
    "notion": "carres"
   }
  ]
 },
 "Tle A": {
  "Statistiques": [
   {
    "enonce": "Dans une enquête sur la taille des élèves d'une classe, la taille est…",
    "reponses": [
     "le caractère étudié"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vocabulaire",
    "source": "cahier",
    "choix": [
     "l'effectif",
     "le caractère étudié",
     "la population",
     "la fréquence"
    ],
    "erreurs": [
     {
      "reponse": "la population",
      "type": "statistique"
     },
     {
      "reponse": "l'effectif",
      "type": "statistique"
     },
     {
      "reponse": "la fréquence",
      "type": "statistique"
     }
    ],
    "indices": [
     "Ce que l'on mesure sur chaque élève."
    ],
    "correction": "La population : les élèves ; le caractère : la taille."
   },
   {
    "enonce": "Le nombre de fois qu'une valeur apparaît s'appelle…",
    "reponses": [
     "l'effectif"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Vocabulaire",
    "source": "cahier",
    "choix": [
     "la moyenne",
     "le mode",
     "l'effectif",
     "la fréquence"
    ],
    "erreurs": [
     {
      "reponse": "la fréquence",
      "type": "statistique"
     },
     {
      "reponse": "la moyenne",
      "type": "statistique"
     },
     {
      "reponse": "le mode",
      "type": "statistique"
     }
    ],
    "indices": [
     "La fréquence est un rapport."
    ],
    "correction": "L'effectif est un nombre de fois ; la fréquence = effectif ÷ effectif total."
   },
   {
    "enonce": "Calcule l'étendue de la série 4 ; 9 ; 11 ; 6 ; 15.",
    "reponses": [
     "11"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Étendue",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "15",
      "type": "oubli_etape"
     },
     {
      "reponse": "9",
      "type": "statistique"
     },
     {
      "reponse": "19",
      "type": "operation"
     }
    ],
    "indices": [
     "Plus grande valeur moins plus petite."
    ],
    "correction": "15 − 4 = 11."
   },
   {
    "enonce": "Calcule la moyenne des notes 8 ; 12 ; 13.",
    "reponses": [
     "11"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "33",
      "type": "oubli_etape"
     },
     {
      "reponse": "12",
      "type": "statistique"
     }
    ],
    "indices": [
     "Additionne, puis divise par le nombre de notes."
    ],
    "correction": "(8 + 12 + 13) ÷ 3 = 33 ÷ 3 = 11."
   },
   {
    "enonce": "Quel est le mode de la série 5 ; 7 ; 7 ; 9 ; 10 ; 7 ; 5 ?",
    "reponses": [
     "7"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Mode",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "statistique"
     },
     {
      "reponse": "5",
      "type": "statistique"
     }
    ],
    "indices": [
     "C'est la valeur la plus fréquente."
    ],
    "correction": "7 apparaît 3 fois : le mode est 7."
   },
   {
    "enonce": "Dans une classe de 40 élèves, 10 viennent à vélo. Quelle est cette fréquence, en % ?",
    "reponses": [
     "25"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Fréquence",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "10",
      "type": "oubli_etape"
     },
     {
      "reponse": "4",
      "type": "inversion"
     },
     {
      "reponse": "30",
      "type": "operation"
     }
    ],
    "indices": [
     "Effectif ÷ effectif total, puis × 100."
    ],
    "correction": "10 ÷ 40 = 0,25, soit 25 %."
   },
   {
    "enonce": "Quelle est la médiane de la série 3 ; 5 ; 8 ; 12 ; 17 ?",
    "reponses": [
     "8"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Médiane",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "statistique"
     },
     {
      "reponse": "12",
      "type": "statistique"
     }
    ],
    "indices": [
     "La série est déjà rangée : prends la valeur du milieu."
    ],
    "correction": "5 valeurs : la 3e, 8, est la médiane (la moyenne, elle, vaut 9)."
   },
   {
    "enonce": "Quelle est la médiane de la série 4 ; 6 ; 9 ; 11 ; 15 ; 20 ?",
    "reponses": [
     "10"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Médiane",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "statistique"
     },
     {
      "reponse": "11",
      "type": "statistique"
     },
     {
      "reponse": "10,83",
      "type": "statistique"
     }
    ],
    "indices": [
     "Nombre pair de valeurs : moyenne des deux du milieu."
    ],
    "correction": "(9 + 11) ÷ 2 = 10."
   },
   {
    "enonce": "Les valeurs 2, 5 et 8 ont pour effectifs 3, 4 et 3. Calcule la moyenne.",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Moyenne pondérée",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "16,67",
      "type": "oubli_etape"
     },
     {
      "reponse": "50",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Divise par l'effectif total, 10."
    ],
    "correction": "(2 × 3 + 5 × 4 + 8 × 3) ÷ 10 = 50 ÷ 10 = 5."
   },
   {
    "enonce": "Un élève a 10 (coefficient 1) et 14 (coefficient 3). Quelle est sa moyenne ?",
    "reponses": [
     "13"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Moyenne pondérée",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "12",
      "type": "statistique"
     },
     {
      "reponse": "52",
      "type": "oubli_etape"
     },
     {
      "reponse": "26",
      "type": "statistique"
     }
    ],
    "indices": [
     "Divise par la somme des coefficients."
    ],
    "correction": "(10 × 1 + 14 × 3) ÷ 4 = 52 ÷ 4 = 13."
   },
   {
    "enonce": "Calcule la variance de la série 2 ; 4 ; 6 ; 8.",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Variance",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "20",
      "type": "oubli_etape"
     },
     {
      "reponse": "2,24",
      "type": "statistique"
     }
    ],
    "indices": [
     "Moyenne des carrés des écarts à la moyenne."
    ],
    "correction": "Moyenne 5 ; écarts −3, −1, 1, 3 ; (9 + 1 + 1 + 9) ÷ 4 = 5."
   },
   {
    "enonce": "La variance d'une série est 2,25. Calcule son écart-type.",
    "reponses": [
     "1,5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Écart-type",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5,0625",
      "type": "racine"
     },
     {
      "reponse": "1,125",
      "type": "racine"
     }
    ],
    "indices": [
     "L'écart-type est la racine carrée de la variance."
    ],
    "correction": "√2,25 = 1,5."
   },
   {
    "enonce": "Les effectifs d'une série rangée sont 3 ; 5 ; 8 ; 4. Quel est l'effectif cumulé croissant de la 3e valeur ?",
    "reponses": [
     "16"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Effectifs cumulés",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "statistique"
     },
     {
      "reponse": "13",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Additionne les effectifs jusqu'à la 3e valeur."
    ],
    "correction": "3 + 5 + 8 = 16."
   },
   {
    "enonce": "Une valeur a un effectif de 12 sur un effectif total de 48. Quelle est sa fréquence (nombre décimal) ?",
    "reponses": [
     "0,25"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Fréquence",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4",
      "type": "inversion"
     },
     {
      "reponse": "12",
      "type": "statistique"
     }
    ],
    "indices": [
     "Effectif ÷ effectif total."
    ],
    "correction": "12 ÷ 48 = 0,25."
   },
   {
    "enonce": "Quel est le centre de la classe [10 ; 20[ ?",
    "reponses": [
     "15"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Classes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "10",
      "type": "statistique"
     },
     {
      "reponse": "20",
      "type": "statistique"
     },
     {
      "reponse": "30",
      "type": "operation"
     }
    ],
    "indices": [
     "Moyenne des deux bornes."
    ],
    "correction": "(10 + 20) ÷ 2 = 15."
   },
   {
    "enonce": "Classes [0 ; 10[, [10 ; 20[, [20 ; 30[ d'effectifs 2, 5, 3. Calcule la moyenne avec les centres des classes.",
    "reponses": [
     "16"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Moyenne par classes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "15",
      "type": "statistique"
     },
     {
      "reponse": "160",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Centres : 5, 15 et 25."
    ],
    "correction": "(5 × 2 + 15 × 5 + 25 × 3) ÷ 10 = 160 ÷ 10 = 16."
   },
   {
    "enonce": "La moyenne de 4 notes est 11. Trois de ces notes sont 9, 12 et 10. Quelle est la quatrième ?",
    "reponses": [
     "13"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "11",
      "type": "statistique"
     },
     {
      "reponse": "31",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "La somme des 4 notes vaut 4 × 11."
    ],
    "correction": "44 − (9 + 12 + 10) = 44 − 31 = 13."
   },
   {
    "enonce": "La moyenne d'une série est 12. On ajoute 2 à chaque valeur. Quelle est la nouvelle moyenne ?",
    "reponses": [
     "14"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Propriétés de la moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "12",
      "type": "statistique"
     },
     {
      "reponse": "24",
      "type": "operation"
     }
    ],
    "indices": [
     "Chaque valeur augmente de 2."
    ],
    "correction": "La moyenne augmente aussi de 2 : 14."
   },
   {
    "enonce": "Cinq femmes récoltent 40, 55, 35, 60 et 50 kg de noix de karité. Quelle est la récolte moyenne, en kg ?",
    "reponses": [
     "48"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Moyenne et médiane",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "50",
      "type": "statistique"
     },
     {
      "reponse": "240",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Additionne les 5 récoltes."
    ],
    "correction": "(40 + 55 + 35 + 60 + 50) ÷ 5 = 240 ÷ 5 = 48 kg."
   },
   {
    "enonce": "Un lycée compte 250 élèves, dont 40 % de filles. Combien y a-t-il de filles ?",
    "reponses": [
     "100"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Pourcentage",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "40",
      "type": "pourcentage"
     },
     {
      "reponse": "10",
      "type": "pourcentage"
     },
     {
      "reponse": "210",
      "type": "pourcentage"
     }
    ],
    "indices": [
     "40 % de 250 = 250 × 40 ÷ 100."
    ],
    "correction": "250 × 40 ÷ 100 = 100 filles."
   }
  ],
  "Suites numériques": [
   {
    "enonce": "Une suite est arithmétique lorsqu'on passe d'un terme au suivant en…",
    "reponses": [
     "ajoutant toujours le même nombre"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Suite arithmétique",
    "source": "cahier",
    "choix": [
     "ajoutant toujours le même nombre",
     "multipliant toujours par le même nombre",
     "ajoutant un nombre chaque fois différent"
    ],
    "erreurs": [
     {
      "reponse": "multipliant toujours par le même nombre",
      "type": "suite_formule"
     },
     {
      "reponse": "ajoutant un nombre chaque fois différent",
      "type": "cours"
     }
    ],
    "indices": [
     "Arithmétique : addition."
    ],
    "correction": "uₙ₊₁ = uₙ + r : on ajoute toujours la raison r.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Une suite est géométrique lorsqu'on passe d'un terme au suivant en…",
    "reponses": [
     "multipliant toujours par le même nombre"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Suite géométrique",
    "source": "cahier",
    "choix": [
     "multipliant par un nombre chaque fois différent",
     "multipliant toujours par le même nombre",
     "ajoutant toujours le même nombre"
    ],
    "erreurs": [
     {
      "reponse": "ajoutant toujours le même nombre",
      "type": "suite_formule"
     },
     {
      "reponse": "multipliant par un nombre chaque fois différent",
      "type": "cours"
     }
    ],
    "indices": [
     "Géométrique : multiplication."
    ],
    "correction": "vₙ₊₁ = q × vₙ : on multiplie toujours par la raison q.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(uₙ) est arithmétique, u₀ = 5 et r = 3. Calcule u₁.",
    "reponses": [
     "8"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Terme suivant",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "15",
      "type": "suite_formule"
     },
     {
      "reponse": "2",
      "type": "signe"
     }
    ],
    "indices": [
     "On ajoute la raison."
    ],
    "correction": "u₁ = 5 + 3 = 8.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(vₙ) est géométrique, v₀ = 5 et q = 3. Calcule v₁.",
    "reponses": [
     "15"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Terme suivant",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "suite_formule"
     }
    ],
    "indices": [
     "On multiplie par la raison."
    ],
    "correction": "v₁ = 5 × 3 = 15.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La suite 7 ; 11 ; 15 ; 19… est arithmétique. Quelle est sa raison ?",
    "reponses": [
     "4"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Raison",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-4",
      "type": "signe"
     },
     {
      "reponse": "11",
      "type": "lecture"
     }
    ],
    "indices": [
     "Calcule u₁ − u₀."
    ],
    "correction": "11 − 7 = 4.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La suite 3 ; 6 ; 12 ; 24… est géométrique. Quelle est sa raison ?",
    "reponses": [
     "2"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Raison",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "suite_formule"
     },
     {
      "reponse": "1/2",
      "type": "inversion"
     }
    ],
    "indices": [
     "Calcule v₁ ÷ v₀."
    ],
    "correction": "6 ÷ 3 = 2.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Pour une suite arithmétique de premier terme u₀, uₙ = …",
    "reponses": [
     "u₀ + n × r"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Formule explicite",
    "source": "cahier",
    "choix": [
     "u₀ + r",
     "u₀ × rⁿ",
     "n × r",
     "u₀ + n × r"
    ],
    "erreurs": [
     {
      "reponse": "u₀ × rⁿ",
      "type": "suite_formule"
     },
     {
      "reponse": "u₀ + r",
      "type": "cours"
     },
     {
      "reponse": "n × r",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "On ajoute n fois la raison."
    ],
    "correction": "uₙ = u₀ + n × r.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(uₙ) est arithmétique, u₀ = 3 et r = 4. Calcule u₁₀.",
    "reponses": [
     "43"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "39",
      "type": "suite_rang"
     },
     {
      "reponse": "47",
      "type": "suite_rang"
     },
     {
      "reponse": "70",
      "type": "priorite"
     }
    ],
    "indices": [
     "uₙ = u₀ + n × r."
    ],
    "correction": "u₁₀ = 3 + 10 × 4 = 43.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(uₙ) est arithmétique, u₁ = 5 et r = 3. Calcule u₂₀.",
    "reponses": [
     "62"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "65",
      "type": "suite_rang"
     },
     {
      "reponse": "59",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "Le premier terme est u₁ : uₙ = u₁ + (n − 1) × r."
    ],
    "correction": "u₂₀ = 5 + 19 × 3 = 62.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(vₙ) est géométrique, v₀ = 5 et q = 2. Calcule v₄.",
    "reponses": [
     "80"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "40",
      "type": "suite_rang"
     },
     {
      "reponse": "13",
      "type": "suite_formule"
     },
     {
      "reponse": "160",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "vₙ = v₀ × qⁿ."
    ],
    "correction": "v₄ = 5 × 2⁴ = 5 × 16 = 80.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(vₙ) est géométrique, v₁ = 2 et q = 3. Calcule v₅.",
    "reponses": [
     "162"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "486",
      "type": "suite_rang"
     },
     {
      "reponse": "54",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "vₙ = v₁ × qⁿ⁻¹."
    ],
    "correction": "v₅ = 2 × 3⁴ = 2 × 81 = 162.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La suite 2 ; 6 ; 18 ; 54 est…",
    "reponses": [
     "géométrique de raison 3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Reconnaître une suite",
    "source": "cahier",
    "choix": [
     "arithmétique de raison 3",
     "géométrique de raison 3",
     "géométrique de raison 4",
     "arithmétique de raison 4"
    ],
    "erreurs": [
     {
      "reponse": "arithmétique de raison 4",
      "type": "suite_formule"
     },
     {
      "reponse": "géométrique de raison 4",
      "type": "suite_formule"
     },
     {
      "reponse": "arithmétique de raison 3",
      "type": "suite_formule"
     }
    ],
    "indices": [
     "Les écarts sont-ils constants ? Les quotients ?"
    ],
    "correction": "6 ÷ 2 = 18 ÷ 6 = 54 ÷ 18 = 3 : géométrique de raison 3.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Une suite arithmétique de raison −2 est…",
    "reponses": [
     "décroissante"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Sens de variation",
    "source": "cahier",
    "choix": [
     "décroissante",
     "croissante",
     "constante"
    ],
    "erreurs": [
     {
      "reponse": "croissante",
      "type": "signe"
     },
     {
      "reponse": "constante",
      "type": "cours"
     }
    ],
    "indices": [
     "On enlève 2 à chaque étape."
    ],
    "correction": "r < 0 : la suite est décroissante.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Calcule 1 + 2 + 3 + … + 10.",
    "reponses": [
     "55"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Somme de termes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "45",
      "type": "suite_rang"
     },
     {
      "reponse": "100",
      "type": "operation"
     }
    ],
    "indices": [
     "Nombre de termes × (premier + dernier) ÷ 2."
    ],
    "correction": "10 × (1 + 10) ÷ 2 = 55.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Calcule 1 + 2 + 4 + 8 + 16 + 32.",
    "reponses": [
     "63"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Somme de termes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "64",
      "type": "suite_formule"
     },
     {
      "reponse": "31",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "Somme géométrique : (qⁿ − 1) ÷ (q − 1) avec 6 termes."
    ],
    "correction": "(2⁶ − 1) ÷ (2 − 1) = 63.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La limite de la suite de terme général 3 × (0,5)ⁿ est…",
    "reponses": [
     "0"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Limite d'une suite géométrique",
    "source": "cahier",
    "choix": [
     "0,5",
     "+∞",
     "3",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "+∞",
      "type": "limite"
     },
     {
      "reponse": "3",
      "type": "limite"
     },
     {
      "reponse": "0,5",
      "type": "limite"
     }
    ],
    "indices": [
     "0,5 est compris entre −1 et 1."
    ],
    "correction": "(0,5)ⁿ tend vers 0, donc 3 × (0,5)ⁿ tend vers 0.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(uₙ) est arithmétique, u₀ = 2 et r = 5. Pour quel n a-t-on uₙ = 47 ?",
    "reponses": [
     "9"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Rang d'un terme",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "10",
      "type": "suite_rang"
     },
     {
      "reponse": "8",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "Résous 2 + 5n = 47."
    ],
    "correction": "5n = 45, donc n = 9.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Awa épargne 500 F la première semaine, puis 100 F de plus chaque semaine. Combien épargne-t-elle la 10e semaine, en F ?",
    "reponses": [
     "1400"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Épargne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1500",
      "type": "suite_rang"
     },
     {
      "reponse": "1000",
      "type": "operation"
     }
    ],
    "indices": [
     "Semaine 1 : 500 F, semaine 2 : 600 F…"
    ],
    "correction": "500 + 9 × 100 = 1 400 F.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Un village compte 2 000 habitants et sa population augmente de 10 % par an. Combien d'habitants aura-t-il dans 2 ans ?",
    "reponses": [
     "2420"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Pourcentage et suite géométrique",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2400",
      "type": "pourcentage"
     },
     {
      "reponse": "2200",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "Chaque année, on multiplie par 1,1."
    ],
    "correction": "2 000 × 1,1² = 2 000 × 1,21 = 2 420.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Awa (500 F la 1re semaine, 100 F de plus chaque semaine) : combien a-t-elle épargné en tout en 10 semaines, en F ?",
    "reponses": [
     "9500"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Somme de termes",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "14000",
      "type": "suite_formule"
     },
     {
      "reponse": "1400",
      "type": "lecture"
     }
    ],
    "indices": [
     "Somme = nombre de termes × (premier + dernier) ÷ 2."
    ],
    "correction": "10 × (500 + 1 400) ÷ 2 = 9 500 F.",
    "notion": "suites_arithmetiques"
   }
  ],
  "Limites": [
   {
    "enonce": "La limite de 1/x quand x tend vers +∞ est…",
    "reponses": [
     "0"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limites usuelles",
    "source": "cahier",
    "choix": [
     "−∞",
     "+∞",
     "0",
     "1"
    ],
    "erreurs": [
     {
      "reponse": "+∞",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "−∞",
      "type": "signe"
     }
    ],
    "indices": [
     "Calcule 1/10, 1/100, 1/1 000…"
    ],
    "correction": "1/x devient aussi proche de 0 qu'on veut."
   },
   {
    "enonce": "La limite de x² quand x tend vers −∞ est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limites usuelles",
    "source": "cahier",
    "choix": [
     "0",
     "−∞",
     "+∞"
    ],
    "erreurs": [
     {
      "reponse": "−∞",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Un carré est positif."
    ],
    "correction": "(−1 000)² = 1 000 000 : la limite est +∞."
   },
   {
    "enonce": "La limite de √x quand x tend vers +∞ est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limites usuelles",
    "source": "cahier",
    "choix": [
     "0",
     "+∞",
     "1"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     }
    ],
    "indices": [
     "√10 000 = 100, √1 000 000 = 1 000…"
    ],
    "correction": "√x grandit sans limite : +∞."
   },
   {
    "enonce": "La limite de −2x² + 5x quand x tend vers +∞ est…",
    "reponses": [
     "−∞"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Limite d'un polynôme",
    "source": "cahier",
    "choix": [
     "0",
     "−2",
     "−∞",
     "+∞"
    ],
    "erreurs": [
     {
      "reponse": "+∞",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "−2",
      "type": "limite"
     }
    ],
    "indices": [
     "Regarde le terme de plus haut degré."
    ],
    "correction": "Même limite que −2x² : −∞."
   },
   {
    "enonce": "La limite de 3x³ − x quand x tend vers −∞ est…",
    "reponses": [
     "−∞"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Limite d'un polynôme",
    "source": "cahier",
    "choix": [
     "+∞",
     "−∞",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "+∞",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Terme de plus haut degré : 3x³."
    ],
    "correction": "(−∞)³ = −∞, donc −∞."
   },
   {
    "enonce": "La limite de 1/x quand x tend vers 0 avec x > 0 est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limite en 0",
    "source": "cahier",
    "choix": [
     "+∞",
     "1",
     "−∞",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "−∞",
      "type": "signe"
     },
     {
      "reponse": "1",
      "type": "limite"
     }
    ],
    "indices": [
     "1/0,1 = 10, 1/0,01 = 100…"
    ],
    "correction": "1/x devient très grand : +∞."
   },
   {
    "enonce": "La limite de x + 1/x quand x tend vers +∞ est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Limite d'une somme",
    "source": "cahier",
    "choix": [
     "1",
     "+∞",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     }
    ],
    "indices": [
     "x tend vers +∞ et 1/x vers 0."
    ],
    "correction": "+∞ + 0 = +∞."
   },
   {
    "enonce": "Calcule la limite de (6x + 1)/(2x − 5) quand x tend vers +∞.",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite d'un quotient",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-1/5",
      "type": "limite"
     },
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "4",
      "type": "operation"
     }
    ],
    "indices": [
     "Garde les termes de plus haut degré."
    ],
    "correction": "6x/(2x) = 3."
   },
   {
    "enonce": "Calcule la limite de (3x² + 1)/(2x² + 5) quand x tend vers +∞ (fraction ou décimal).",
    "reponses": [
     "3/2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite d'un quotient",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1/5",
      "type": "limite"
     },
     {
      "reponse": "2/3",
      "type": "inversion"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Garde les termes de plus haut degré."
    ],
    "correction": "3x²/(2x²) = 3/2."
   },
   {
    "enonce": "Calcule la limite de (x + 2)/(x² + 1) quand x tend vers +∞.",
    "reponses": [
     "0"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite d'un quotient",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "2",
      "type": "limite"
     }
    ],
    "indices": [
     "Le dénominateur est de degré plus élevé."
    ],
    "correction": "x/x² = 1/x tend vers 0."
   },
   {
    "enonce": "La limite de (x² + 1)/(x − 3) quand x tend vers +∞ est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite d'un quotient",
    "source": "cahier",
    "choix": [
     "−1/3",
     "1",
     "0",
     "+∞"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "−1/3",
      "type": "limite"
     }
    ],
    "indices": [
     "Le numérateur est de degré plus élevé."
    ],
    "correction": "x²/x = x tend vers +∞."
   },
   {
    "enonce": "Calcule la limite de 2x + 3 quand x tend vers 1.",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite en un point",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "oubli_etape"
     },
     {
      "reponse": "3",
      "type": "limite"
     }
    ],
    "indices": [
     "Remplace x par 1."
    ],
    "correction": "2 × 1 + 3 = 5."
   },
   {
    "enonce": "Calcule la limite de (x² − 4)/(x − 2) quand x tend vers 2.",
    "reponses": [
     "4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Forme indéterminée",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "2",
      "type": "limite"
     }
    ],
    "indices": [
     "x² − 4 = (x − 2)(x + 2)."
    ],
    "correction": "Pour x ≠ 2, le quotient vaut x + 2, qui tend vers 4."
   },
   {
    "enonce": "La courbe de f(x) = 3 + 1/x a une asymptote horizontale d'équation y = a. Que vaut a ?",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Asymptote horizontale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     }
    ],
    "indices": [
     "Cherche la limite de f en +∞."
    ],
    "correction": "1/x tend vers 0, donc f(x) tend vers 3 : y = 3."
   },
   {
    "enonce": "La courbe de f(x) = (2x + 1)/(x − 4) a une asymptote verticale d'équation x = a. Que vaut a ?",
    "reponses": [
     "4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Asymptote verticale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-4",
      "type": "signe"
     },
     {
      "reponse": "2",
      "type": "limite"
     },
     {
      "reponse": "-1/2",
      "type": "limite"
     }
    ],
    "indices": [
     "Quelle valeur annule le dénominateur ?"
    ],
    "correction": "x − 4 = 0 pour x = 4."
   },
   {
    "enonce": "Calcule la limite de √(4 + 5/x) quand x tend vers +∞.",
    "reponses": [
     "2"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Limite d'une racine",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4",
      "type": "oubli_etape"
     },
     {
      "reponse": "3",
      "type": "limite"
     }
    ],
    "indices": [
     "Cherche d'abord la limite de ce qui est sous la racine."
    ],
    "correction": "4 + 5/x tend vers 4, et √4 = 2."
   },
   {
    "enonce": "La limite de 1/(x − 3) quand x tend vers 3 avec x > 3 est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Limite à droite",
    "source": "cahier",
    "choix": [
     "3",
     "−∞",
     "+∞",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "−∞",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "3",
      "type": "limite"
     }
    ],
    "indices": [
     "x − 3 est un petit nombre positif."
    ],
    "correction": "1/(petit nombre positif) : +∞."
   },
   {
    "enonce": "Calcule la limite de (x² − x)/x quand x tend vers 0.",
    "reponses": [
     "-1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Forme indéterminée",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "signe"
     }
    ],
    "indices": [
     "Simplifie par x."
    ],
    "correction": "Pour x ≠ 0, le quotient vaut x − 1, qui tend vers −1."
   },
   {
    "enonce": "Une coopérative fabrique x savons ; le coût moyen est C(x) = (500 + 2x)/x F par savon. Vers quelle valeur tend C(x) quand x devient très grand ?",
    "reponses": [
     "2"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Coût moyen",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "500",
      "type": "limite"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "C(x) = 500/x + 2."
    ],
    "correction": "500/x tend vers 0, donc C(x) tend vers 2 F."
   },
   {
    "enonce": "La température d'un plat sorti du four est T(t) = 30 + 60/(t + 1) en °C, t en minutes. Vers quelle température tend-il ?",
    "reponses": [
     "30"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Température",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "90",
      "type": "limite"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Que devient 60/(t + 1) quand t est très grand ?"
    ],
    "correction": "60/(t + 1) tend vers 0 : la température tend vers 30 °C."
   }
  ],
  "Dérivation": [
   {
    "enonce": "La dérivée de x² est…",
    "reponses": [
     "2x"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivées usuelles",
    "source": "cahier",
    "choix": [
     "2x",
     "x",
     "2x²",
     "x³/3"
    ],
    "erreurs": [
     {
      "reponse": "x",
      "type": "derivee"
     },
     {
      "reponse": "2x²",
      "type": "derivee"
     },
     {
      "reponse": "x³/3",
      "type": "primitive"
     }
    ],
    "indices": [
     "On multiplie par l'exposant et on le diminue de 1."
    ],
    "correction": "(x²)' = 2x.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de x³ est…",
    "reponses": [
     "3x²"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivées usuelles",
    "source": "cahier",
    "choix": [
     "x²",
     "3x",
     "3x²",
     "3x³"
    ],
    "erreurs": [
     {
      "reponse": "x²",
      "type": "derivee"
     },
     {
      "reponse": "3x³",
      "type": "derivee"
     },
     {
      "reponse": "3x",
      "type": "derivee"
     }
    ],
    "indices": [
     "Même règle : (xⁿ)' = n xⁿ⁻¹."
    ],
    "correction": "(x³)' = 3x².",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée d'une constante k est…",
    "reponses": [
     "0"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivées usuelles",
    "source": "cahier",
    "choix": [
     "k",
     "1",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "k",
      "type": "derivee"
     },
     {
      "reponse": "1",
      "type": "derivee"
     }
    ],
    "indices": [
     "Une constante ne varie pas."
    ],
    "correction": "(k)' = 0.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de 1/x est…",
    "reponses": [
     "−1/x²"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivées usuelles",
    "source": "cahier",
    "choix": [
     "ln x",
     "1/x²",
     "−1/x²",
     "−1/x"
    ],
    "erreurs": [
     {
      "reponse": "1/x²",
      "type": "signe"
     },
     {
      "reponse": "ln x",
      "type": "primitive"
     },
     {
      "reponse": "−1/x",
      "type": "derivee"
     }
    ],
    "indices": [
     "1/x est décroissante sur ]0 ; +∞[."
    ],
    "correction": "(1/x)' = −1/x².",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de √x est…",
    "reponses": [
     "1/(2√x)"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivées usuelles",
    "source": "cahier",
    "choix": [
     "1/√x",
     "1/(2√x)",
     "√x/2",
     "2√x"
    ],
    "erreurs": [
     {
      "reponse": "2√x",
      "type": "derivee"
     },
     {
      "reponse": "1/√x",
      "type": "derivee"
     },
     {
      "reponse": "√x/2",
      "type": "derivee"
     }
    ],
    "indices": [
     "√x = x^(1/2)."
    ],
    "correction": "(√x)' = 1/(2√x).",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = 3x² + 5x est…",
    "reponses": [
     "6x + 5"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Dérivée d'un polynôme",
    "source": "cahier",
    "choix": [
     "6x + 5",
     "3x + 5",
     "6x² + 5",
     "6x"
    ],
    "erreurs": [
     {
      "reponse": "3x + 5",
      "type": "derivee"
     },
     {
      "reponse": "6x² + 5",
      "type": "derivee"
     },
     {
      "reponse": "6x",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "La dérivée de x² est 2x."
    ],
    "correction": "3 × 2x + 5 = 6x + 5.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = 4x³ − 2x + 7 est…",
    "reponses": [
     "12x² − 2"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Dérivée d'un polynôme",
    "source": "cahier",
    "choix": [
     "12x² − 2 + 7",
     "12x³ − 2",
     "4x² − 2",
     "12x² − 2"
    ],
    "erreurs": [
     {
      "reponse": "12x² − 2 + 7",
      "type": "derivee"
     },
     {
      "reponse": "4x² − 2",
      "type": "derivee"
     },
     {
      "reponse": "12x³ − 2",
      "type": "derivee"
     }
    ],
    "indices": [
     "La dérivée de la constante 7 est 0."
    ],
    "correction": "4 × 3x² − 2 + 0 = 12x² − 2.",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x³ − 4x. Calcule f'(2).",
    "reponses": [
     "8"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Nombre dérivé",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "lecture"
     },
     {
      "reponse": "12",
      "type": "oubli_etape"
     },
     {
      "reponse": "2",
      "type": "derivee"
     }
    ],
    "indices": [
     "Dérive d'abord, remplace ensuite."
    ],
    "correction": "f'(x) = 3x² − 4, donc f'(2) = 12 − 4 = 8.",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = 3x² − 5x. Calcule f'(2).",
    "reponses": [
     "7"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Nombre dérivé",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "lecture"
     },
     {
      "reponse": "12",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "f'(x) = 6x − 5."
    ],
    "correction": "f'(2) = 12 − 5 = 7.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = (x + 1)(x − 2) est…",
    "reponses": [
     "2x − 1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Dérivée d'un produit",
    "source": "cahier",
    "choix": [
     "1",
     "2x − 1",
     "2x + 1",
     "x² − x − 2"
    ],
    "erreurs": [
     {
      "reponse": "1",
      "type": "derivee"
     },
     {
      "reponse": "2x + 1",
      "type": "signe"
     },
     {
      "reponse": "x² − x − 2",
      "type": "derivee"
     }
    ],
    "indices": [
     "Développe d'abord : x² − x − 2."
    ],
    "correction": "f(x) = x² − x − 2, donc f'(x) = 2x − 1.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = 1/(x + 1) est…",
    "reponses": [
     "−1/(x + 1)²"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Dérivée d'un inverse",
    "source": "cahier",
    "choix": [
     "−1/(x + 1)",
     "1/(x + 1)²",
     "−1/(x + 1)²",
     "ln(x + 1)"
    ],
    "erreurs": [
     {
      "reponse": "1/(x + 1)²",
      "type": "signe"
     },
     {
      "reponse": "−1/(x + 1)",
      "type": "derivee"
     },
     {
      "reponse": "ln(x + 1)",
      "type": "primitive"
     }
    ],
    "indices": [
     "(1/u)' = −u'/u²."
    ],
    "correction": "u = x + 1, u' = 1 : f'(x) = −1/(x + 1)².",
    "notion": "derivation"
   },
   {
    "enonce": "Si f' est négative sur un intervalle, alors f y est…",
    "reponses": [
     "décroissante"
    ],
    "niveau": 2,
    "rubrique": "Cours",
    "competence": "Dérivée et variations",
    "source": "cahier",
    "choix": [
     "constante",
     "croissante",
     "décroissante",
     "négative"
    ],
    "erreurs": [
     {
      "reponse": "croissante",
      "type": "signe"
     },
     {
      "reponse": "négative",
      "type": "cours"
     },
     {
      "reponse": "constante",
      "type": "cours"
     }
    ],
    "indices": [
     "Le signe de f' donne le sens de variation."
    ],
    "correction": "f' < 0 : f est décroissante (cela ne dit rien du signe de f).",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x². Quel est le coefficient directeur de la tangente au point d'abscisse 3 ?",
    "reponses": [
     "6"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Tangente",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "lecture"
     },
     {
      "reponse": "3",
      "type": "derivee"
     }
    ],
    "indices": [
     "Le coefficient directeur est f'(3)."
    ],
    "correction": "f'(x) = 2x, donc f'(3) = 6.",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x². La tangente au point d'abscisse 1 a pour équation y = 2x + b. Que vaut b ?",
    "reponses": [
     "-1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Tangente",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "y = f'(1)(x − 1) + f(1)."
    ],
    "correction": "y = 2(x − 1) + 1 = 2x − 1, donc b = −1.",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x² − 6x + 1. Pour quelle valeur de x a-t-on f'(x) = 0 ?",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Extremum",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "6",
      "type": "derivee"
     },
     {
      "reponse": "-3",
      "type": "signe"
     }
    ],
    "indices": [
     "f'(x) = 2x − 6."
    ],
    "correction": "2x − 6 = 0, donc x = 3.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = (2x + 1)³ est…",
    "reponses": [
     "6(2x + 1)²"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Dérivée d'une composée",
    "source": "cahier",
    "choix": [
     "6(2x + 1)³",
     "6(2x + 1)²",
     "3(2x + 1)²",
     "3(2x)²"
    ],
    "erreurs": [
     {
      "reponse": "3(2x + 1)²",
      "type": "derivee_composee"
     },
     {
      "reponse": "6(2x + 1)³",
      "type": "derivee"
     },
     {
      "reponse": "3(2x)²",
      "type": "derivee_composee"
     }
    ],
    "indices": [
     "N'oublie pas de multiplier par la dérivée de 2x + 1."
    ],
    "correction": "3 × (2x + 1)² × 2 = 6(2x + 1)².",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x² − 6x + 1. Quelle est la valeur minimale de f ?",
    "reponses": [
     "-8"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Minimum",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "lecture"
     },
     {
      "reponse": "1",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Le minimum est atteint en x = 3."
    ],
    "correction": "f(3) = 9 − 18 + 1 = −8.",
    "notion": "derivation"
   },
   {
    "enonce": "La dérivée de f(x) = x/(x + 1) est…",
    "reponses": [
     "1/(x + 1)²"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Dérivée d'un quotient",
    "source": "cahier",
    "choix": [
     "−1/(x + 1)²",
     "(2x + 1)/(x + 1)²",
     "1/(x + 1)²",
     "1"
    ],
    "erreurs": [
     {
      "reponse": "1",
      "type": "derivee"
     },
     {
      "reponse": "(2x + 1)/(x + 1)²",
      "type": "signe"
     },
     {
      "reponse": "−1/(x + 1)²",
      "type": "signe"
     }
    ],
    "indices": [
     "(u/v)' = (u'v − uv')/v²."
    ],
    "correction": "(x + 1 − x)/(x + 1)² = 1/(x + 1)².",
    "notion": "derivation"
   },
   {
    "enonce": "Le bénéfice d'une coopérative est B(x) = −x² + 40x − 300 (en milliers de F) pour x objets vendus. Pour quel x le bénéfice est-il maximal ?",
    "reponses": [
     "20"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Optimisation",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "40",
      "type": "derivee"
     },
     {
      "reponse": "-20",
      "type": "signe"
     }
    ],
    "indices": [
     "Résous B'(x) = 0."
    ],
    "correction": "B'(x) = −2x + 40 = 0, donc x = 20.",
    "notion": "derivation"
   },
   {
    "enonce": "Avec B(x) = −x² + 40x − 300 (milliers de F), quel est le bénéfice maximal, en milliers de F ?",
    "reponses": [
     "100"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Optimisation",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "20",
      "type": "lecture"
     },
     {
      "reponse": "400",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Calcule B(20)."
    ],
    "correction": "B(20) = −400 + 800 − 300 = 100.",
    "notion": "derivation"
   }
  ]
 },
 "Tle D": {
  "Suites numériques": [
   {
    "enonce": "La relation uₙ₊₁ = uₙ + 4 définit une suite…",
    "reponses": [
     "arithmétique de raison 4"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Suite arithmétique",
    "source": "cahier",
    "choix": [
     "géométrique de raison 4",
     "arithmétique de raison −4",
     "arithmétique de raison 4"
    ],
    "erreurs": [
     {
      "reponse": "géométrique de raison 4",
      "type": "suite_formule"
     },
     {
      "reponse": "arithmétique de raison −4",
      "type": "signe"
     }
    ],
    "indices": [
     "On ajoute 4 à chaque étape."
    ],
    "correction": "uₙ₊₁ − uₙ = 4 : suite arithmétique de raison 4.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La relation vₙ₊₁ = 0,5 vₙ définit une suite…",
    "reponses": [
     "géométrique de raison 0,5"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Suite géométrique",
    "source": "cahier",
    "choix": [
     "géométrique de raison 0,5",
     "arithmétique de raison 0,5",
     "géométrique de raison 2"
    ],
    "erreurs": [
     {
      "reponse": "arithmétique de raison 0,5",
      "type": "suite_formule"
     },
     {
      "reponse": "géométrique de raison 2",
      "type": "inversion"
     }
    ],
    "indices": [
     "On multiplie par 0,5 à chaque étape."
    ],
    "correction": "Suite géométrique de raison 0,5.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "u₀ = 2 et uₙ₊₁ = 3uₙ − 1. Calcule u₂.",
    "reponses": [
     "14"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Suite définie par récurrence",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "suite_rang"
     },
     {
      "reponse": "17",
      "type": "operation"
     }
    ],
    "indices": [
     "Calcule d'abord u₁."
    ],
    "correction": "u₁ = 3 × 2 − 1 = 5 ; u₂ = 3 × 5 − 1 = 14.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(uₙ) est arithmétique, u₁ = 5 et r = 3. Calcule u₂₀.",
    "reponses": [
     "62"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "65",
      "type": "suite_rang"
     },
     {
      "reponse": "59",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "uₙ = u₁ + (n − 1) × r."
    ],
    "correction": "5 + 19 × 3 = 62.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(vₙ) est géométrique, v₁ = 2 et q = 3. Calcule v₅.",
    "reponses": [
     "162"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Terme général",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "486",
      "type": "suite_rang"
     },
     {
      "reponse": "54",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "vₙ = v₁ × qⁿ⁻¹."
    ],
    "correction": "2 × 3⁴ = 162.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Si uₙ₊₁ − uₙ > 0 pour tout n, la suite est…",
    "reponses": [
     "croissante"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Sens de variation",
    "source": "cahier",
    "choix": [
     "croissante",
     "positive",
     "convergente",
     "décroissante"
    ],
    "erreurs": [
     {
      "reponse": "décroissante",
      "type": "signe"
     },
     {
      "reponse": "convergente",
      "type": "cours"
     },
     {
      "reponse": "positive",
      "type": "cours"
     }
    ],
    "indices": [
     "Chaque terme est plus grand que le précédent."
    ],
    "correction": "uₙ₊₁ > uₙ : la suite est croissante.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Si 0 < q < 1, la limite de qⁿ est…",
    "reponses": [
     "0"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limite d'une suite géométrique",
    "source": "cahier",
    "choix": [
     "1",
     "q",
     "0",
     "+∞"
    ],
    "erreurs": [
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "+∞",
      "type": "limite"
     },
     {
      "reponse": "q",
      "type": "limite"
     }
    ],
    "indices": [
     "Calcule 0,5², 0,5³, 0,5¹⁰…"
    ],
    "correction": "Pour 0 < q < 1, qⁿ tend vers 0.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La limite de 2ⁿ est…",
    "reponses": [
     "+∞"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite",
    "source": "cahier",
    "choix": [
     "0",
     "2",
     "+∞"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "2",
      "type": "limite"
     }
    ],
    "indices": [
     "2¹⁰ = 1 024, 2²⁰ ≈ 1 000 000…"
    ],
    "correction": "q = 2 > 1 : 2ⁿ tend vers +∞.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La limite de (3n + 1)/(n + 2) est…",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite",
    "source": "cahier",
    "choix": [
     "1/2",
     "+∞",
     "1",
     "3"
    ],
    "erreurs": [
     {
      "reponse": "1/2",
      "type": "limite"
     },
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "+∞",
      "type": "limite"
     }
    ],
    "indices": [
     "Garde les termes de plus haut degré."
    ],
    "correction": "3n/n = 3.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Une suite croissante et majorée est…",
    "reponses": [
     "convergente"
    ],
    "niveau": 2,
    "rubrique": "Cours",
    "competence": "Convergence",
    "source": "cahier",
    "choix": [
     "divergente",
     "constante",
     "convergente",
     "décroissante"
    ],
    "erreurs": [
     {
      "reponse": "divergente",
      "type": "limite"
     },
     {
      "reponse": "constante",
      "type": "cours"
     },
     {
      "reponse": "décroissante",
      "type": "cours"
     }
    ],
    "indices": [
     "Elle monte sans dépasser un plafond."
    ],
    "correction": "Théorème : toute suite croissante et majorée converge.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "u₀ = 1 et uₙ₊₁ = 0,5 uₙ + 3. La suite converge. Quelle est sa limite ?",
    "reponses": [
     "6"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite d'une suite récurrente",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "oubli_etape"
     },
     {
      "reponse": "2",
      "type": "signe"
     }
    ],
    "indices": [
     "La limite ℓ vérifie ℓ = 0,5 ℓ + 3."
    ],
    "correction": "0,5 ℓ = 3, donc ℓ = 6.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Calcule 1 + 3 + 9 + … + 3⁵.",
    "reponses": [
     "364"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Somme géométrique",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1093",
      "type": "suite_rang"
     },
     {
      "reponse": "243",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "6 termes de raison 3 : (3⁶ − 1) ÷ (3 − 1)."
    ],
    "correction": "(729 − 1) ÷ 2 = 364.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Calcule la somme des 20 premiers nombres impairs : 1 + 3 + 5 + … + 39.",
    "reponses": [
     "400"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Somme arithmétique",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "380",
      "type": "suite_rang"
     },
     {
      "reponse": "420",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "20 termes, premier 1, dernier 39."
    ],
    "correction": "20 × (1 + 39) ÷ 2 = 400.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "uₙ₊₁ = 2uₙ − 3 et vₙ = uₙ − 3. La suite (vₙ) est géométrique : quelle est sa raison ?",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Suite auxiliaire",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-3",
      "type": "suite_formule"
     },
     {
      "reponse": "3",
      "type": "suite_formule"
     }
    ],
    "indices": [
     "Calcule vₙ₊₁ = uₙ₊₁ − 3 en fonction de vₙ."
    ],
    "correction": "vₙ₊₁ = 2uₙ − 6 = 2(uₙ − 3) = 2vₙ : raison 2.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Dans un raisonnement par récurrence, l'étape où l'on vérifie que P(0) est vraie s'appelle…",
    "reponses": [
     "l'initialisation"
    ],
    "niveau": 2,
    "rubrique": "Cours",
    "competence": "Raisonnement par récurrence",
    "source": "cahier",
    "choix": [
     "la conclusion",
     "l'hérédité",
     "l'initialisation"
    ],
    "erreurs": [
     {
      "reponse": "l'hérédité",
      "type": "cours"
     },
     {
      "reponse": "la conclusion",
      "type": "cours"
     }
    ],
    "indices": [
     "C'est la première étape."
    ],
    "correction": "Initialisation (P(0)), puis hérédité (P(n) ⇒ P(n + 1)), puis conclusion.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "uₙ₊₁ = 2uₙ − 3 et u₀ = 5. Avec vₙ = uₙ − 3, on a vₙ = v₀ × 2ⁿ. Calcule u₃.",
    "reponses": [
     "19"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Suite auxiliaire",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "16",
      "type": "oubli_etape"
     },
     {
      "reponse": "40",
      "type": "suite_formule"
     }
    ],
    "indices": [
     "v₀ = 5 − 3 = 2 ; calcule v₃, puis u₃ = v₃ + 3."
    ],
    "correction": "v₃ = 2 × 2³ = 16, donc u₃ = 19.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "La limite de 1 − 0,8ⁿ est…",
    "reponses": [
     "1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Limite",
    "source": "cahier",
    "choix": [
     "0,2",
     "0",
     "1"
    ],
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "0,2",
      "type": "limite"
     }
    ],
    "indices": [
     "0,8ⁿ tend vers 0."
    ],
    "correction": "1 − 0 = 1.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "(vₙ) est géométrique, v₀ = 1 et q = 2. Quel est le plus petit entier n tel que vₙ > 1 000 ?",
    "reponses": [
     "10"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Seuil",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "suite_rang"
     },
     {
      "reponse": "11",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "2⁹ = 512 et 2¹⁰ = 1 024."
    ],
    "correction": "2¹⁰ = 1 024 > 1 000 et 2⁹ = 512 < 1 000 : n = 10.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Un capital de 100 000 F est placé à 5 % par an, intérêts composés. Quel est le capital au bout de 2 ans, en F ?",
    "reponses": [
     "110250"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Intérêts composés",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "110000",
      "type": "suite_formule"
     },
     {
      "reponse": "105000",
      "type": "suite_rang"
     }
    ],
    "indices": [
     "Chaque année, on multiplie par 1,05."
    ],
    "correction": "100 000 × 1,05² = 110 250 F.",
    "notion": "suites_arithmetiques"
   },
   {
    "enonce": "Chaque jour, on puise 20 % de l'eau d'une citerne, puis on y verse 100 L : uₙ₊₁ = 0,8 uₙ + 100. Vers quel volume, en L, la quantité d'eau se stabilise-t-elle ?",
    "reponses": [
     "500"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Suite récurrente",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1000",
      "type": "limite"
     },
     {
      "reponse": "100",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Résous ℓ = 0,8 ℓ + 100."
    ],
    "correction": "0,2 ℓ = 100, donc ℓ = 500 L.",
    "notion": "suites_arithmetiques"
   }
  ],
  "Statistiques": [
   {
    "enonce": "Un nuage de points représente…",
    "reponses": [
     "une série statistique à deux variables"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Série à deux variables",
    "source": "cahier",
    "choix": [
     "une série à une seule variable",
     "une série statistique à deux variables",
     "une fonction affine"
    ],
    "erreurs": [
     {
      "reponse": "une série à une seule variable",
      "type": "statistique"
     },
     {
      "reponse": "une fonction affine",
      "type": "statistique"
     }
    ],
    "indices": [
     "Chaque point a deux coordonnées (x ; y)."
    ],
    "correction": "Chaque point représente un couple (xᵢ ; yᵢ) : série à deux variables."
   },
   {
    "enonce": "Le point moyen du nuage (1 ; 2), (2 ; 5), (6 ; 8) est…",
    "reponses": [
     "(3 ; 5)"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Point moyen",
    "source": "cahier",
    "choix": [
     "(3 ; 5)",
     "(2 ; 5)",
     "(9 ; 15)",
     "(5 ; 3)"
    ],
    "erreurs": [
     {
      "reponse": "(9 ; 15)",
      "type": "oubli_etape"
     },
     {
      "reponse": "(5 ; 3)",
      "type": "inversion"
     },
     {
      "reponse": "(2 ; 5)",
      "type": "statistique"
     }
    ],
    "indices": [
     "Moyenne des x, puis moyenne des y."
    ],
    "correction": "(1 + 2 + 6) ÷ 3 = 3 et (2 + 5 + 8) ÷ 3 = 5."
   },
   {
    "enonce": "Les valeurs de x sont 2 ; 4 ; 6 ; 8. Calcule x̄.",
    "reponses": [
     "5"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "20",
      "type": "oubli_etape"
     },
     {
      "reponse": "4",
      "type": "statistique"
     }
    ],
    "indices": [
     "Somme ÷ nombre de valeurs."
    ],
    "correction": "20 ÷ 4 = 5."
   },
   {
    "enonce": "Dans un tableau à double entrée, une ligne contient les effectifs 4 ; 7 ; 9. Quel est l'effectif marginal de cette ligne ?",
    "reponses": [
     "20"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Distribution marginale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "9",
      "type": "statistique"
     },
     {
      "reponse": "6,67",
      "type": "statistique"
     }
    ],
    "indices": [
     "Additionne la ligne."
    ],
    "correction": "4 + 7 + 9 = 20."
   },
   {
    "enonce": "Si r est proche de 1, on peut dire que…",
    "reponses": [
     "la corrélation est forte et positive"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Coefficient de corrélation",
    "source": "cahier",
    "choix": [
     "il n'y a aucune corrélation",
     "la corrélation est forte et négative",
     "la corrélation est forte et positive"
    ],
    "erreurs": [
     {
      "reponse": "il n'y a aucune corrélation",
      "type": "statistique"
     },
     {
      "reponse": "la corrélation est forte et négative",
      "type": "signe"
     }
    ],
    "indices": [
     "r est compris entre −1 et 1."
    ],
    "correction": "r proche de 1 : forte corrélation positive, l'ajustement affine est justifié."
   },
   {
    "enonce": "Si r = −0,95, la corrélation est…",
    "reponses": [
     "forte et négative"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Coefficient de corrélation",
    "source": "cahier",
    "choix": [
     "forte et négative",
     "faible",
     "forte et positive"
    ],
    "erreurs": [
     {
      "reponse": "faible",
      "type": "statistique"
     },
     {
      "reponse": "forte et positive",
      "type": "signe"
     }
    ],
    "indices": [
     "Regarde le signe et la valeur absolue de r."
    ],
    "correction": "|r| proche de 1 et r < 0 : forte corrélation négative."
   },
   {
    "enonce": "Une droite d'ajustement a pour équation y = 1,5x + 4. Quelle valeur prévoit-elle pour x = 10 ?",
    "reponses": [
     "19"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Prévision",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "55",
      "type": "priorite"
     },
     {
      "reponse": "15,5",
      "type": "operation"
     }
    ],
    "indices": [
     "Remplace x par 10."
    ],
    "correction": "1,5 × 10 + 4 = 19."
   },
   {
    "enonce": "Les valeurs de x sont 1 ; 3 ; 5 ; 7. Calcule V(x).",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Variance",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "20",
      "type": "oubli_etape"
     },
     {
      "reponse": "4",
      "type": "statistique"
     }
    ],
    "indices": [
     "Moyenne des carrés des écarts à x̄ = 4."
    ],
    "correction": "(9 + 1 + 1 + 9) ÷ 4 = 5."
   },
   {
    "enonce": "x : 1 ; 2 ; 3 et y : 2 ; 4 ; 9. Calcule cov(x, y) = moyenne des xy − x̄ × ȳ (fraction ou décimal à 0,01 près).",
    "reponses": [
     "7/3",
     "2,33",
     "2,333"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Covariance",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "15",
      "type": "oubli_etape"
     },
     {
      "reponse": "10",
      "type": "statistique"
     }
    ],
    "indices": [
     "Moyenne des xy : (2 + 8 + 27) ÷ 3."
    ],
    "correction": "37/3 − 2 × 5 = 37/3 − 30/3 = 7/3 ≈ 2,33."
   },
   {
    "enonce": "La covariance de (x, y) vaut 6 et la variance de x vaut 4. Quel est le coefficient directeur a de la droite de régression de y en x ?",
    "reponses": [
     "1,5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Droite de régression",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "24",
      "type": "operation"
     },
     {
      "reponse": "0,667",
      "type": "inversion"
     }
    ],
    "indices": [
     "a = cov(x, y) ÷ V(x)."
    ],
    "correction": "6 ÷ 4 = 1,5."
   },
   {
    "enonce": "a = 2, x̄ = 3 et ȳ = 10. Calcule b = ȳ − a x̄.",
    "reponses": [
     "4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Droite de régression",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "16",
      "type": "signe"
     },
     {
      "reponse": "7",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "b = 10 − 2 × 3."
    ],
    "correction": "b = 10 − 6 = 4."
   },
   {
    "enonce": "La droite de régression de y en x passe toujours par…",
    "reponses": [
     "le point moyen G(x̄ ; ȳ)"
    ],
    "niveau": 2,
    "rubrique": "Cours",
    "competence": "Droite de régression",
    "source": "cahier",
    "choix": [
     "le point moyen G(x̄ ; ȳ)",
     "le premier point du nuage",
     "l'origine du repère"
    ],
    "erreurs": [
     {
      "reponse": "l'origine du repère",
      "type": "statistique"
     },
     {
      "reponse": "le premier point du nuage",
      "type": "statistique"
     }
    ],
    "indices": [
     "Pense au calcul de b."
    ],
    "correction": "b = ȳ − a x̄ garantit que G(x̄ ; ȳ) est sur la droite."
   },
   {
    "enonce": "cov(x, y) = 6, σx = 2 et σy = 4. Calcule r.",
    "reponses": [
     "0,75"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Coefficient de corrélation",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "oubli_etape"
     },
     {
      "reponse": "12",
      "type": "operation"
     }
    ],
    "indices": [
     "r = cov ÷ (σx × σy)."
    ],
    "correction": "6 ÷ (2 × 4) = 0,75."
   },
   {
    "enonce": "Sur 50 élèves, il y a 20 filles, dont 12 font du sport. Quelle est la fréquence des sportives parmi les filles (nombre décimal) ?",
    "reponses": [
     "0,6"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Fréquence conditionnelle",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0,24",
      "type": "statistique"
     },
     {
      "reponse": "0,4",
      "type": "lecture"
     }
    ],
    "indices": [
     "On divise par le nombre de filles."
    ],
    "correction": "12 ÷ 20 = 0,6."
   },
   {
    "enonce": "La droite d'ajustement est y = −2x + 30. Pour quelle valeur de x prévoit-on y = 10 ?",
    "reponses": [
     "10"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Prévision",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-10",
      "type": "signe"
     },
     {
      "reponse": "20",
      "type": "equation"
     }
    ],
    "indices": [
     "Résous −2x + 30 = 10."
    ],
    "correction": "−2x = −20, donc x = 10."
   },
   {
    "enonce": "Les points moyens des deux moitiés du nuage sont G₁(2 ; 5) et G₂(6 ; 13). Quel est le coefficient directeur de (G₁G₂) ?",
    "reponses": [
     "2"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Méthode de Mayer",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0,5",
      "type": "inversion"
     },
     {
      "reponse": "8",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "a = (13 − 5) ÷ (6 − 2)."
    ],
    "correction": "8 ÷ 4 = 2."
   },
   {
    "enonce": "La droite (G₁G₂) passe par G₁(2 ; 5) et a pour coefficient directeur 2. Quelle est son ordonnée à l'origine ?",
    "reponses": [
     "1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Méthode de Mayer",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "lecture"
     },
     {
      "reponse": "9",
      "type": "signe"
     }
    ],
    "indices": [
     "5 = 2 × 2 + b."
    ],
    "correction": "b = 5 − 4 = 1."
   },
   {
    "enonce": "Si cov(x, y) = 0, alors…",
    "reponses": [
     "il n'y a pas de corrélation linéaire"
    ],
    "niveau": 3,
    "rubrique": "Cours",
    "competence": "Covariance nulle",
    "source": "cahier",
    "choix": [
     "la corrélation est parfaite",
     "il n'y a pas de corrélation linéaire",
     "r = 1"
    ],
    "erreurs": [
     {
      "reponse": "la corrélation est parfaite",
      "type": "statistique"
     },
     {
      "reponse": "r = 1",
      "type": "statistique"
     }
    ],
    "indices": [
     "r = cov ÷ (σx σy)."
    ],
    "correction": "cov = 0 donne r = 0 : pas de corrélation linéaire."
   },
   {
    "enonce": "Les ventes d'une boutique (en milliers de F) sont ajustées par y = 12x + 50, où x est le numéro du mois. Quelle vente prévoit-on pour le mois 10 ?",
    "reponses": [
     "170"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Prévision",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "620",
      "type": "priorite"
     },
     {
      "reponse": "62",
      "type": "operation"
     }
    ],
    "indices": [
     "Remplace x par 10."
    ],
    "correction": "12 × 10 + 50 = 170."
   },
   {
    "enonce": "La masse y (en kg) en fonction de la taille x (en cm) est ajustée par y = 0,8x − 60. Quelle masse prévoit-on pour 170 cm ?",
    "reponses": [
     "76"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Prévision",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "136",
      "type": "oubli_etape"
     },
     {
      "reponse": "80",
      "type": "operation"
     }
    ],
    "indices": [
     "0,8 × 170, puis − 60."
    ],
    "correction": "136 − 60 = 76 kg."
   }
  ],
  "Étude de fonctions": [
   {
    "enonce": "La limite de x³ quand x tend vers −∞ est…",
    "reponses": [
     "−∞"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Limites",
    "source": "cahier",
    "choix": [
     "+∞",
     "−∞",
     "0"
    ],
    "erreurs": [
     {
      "reponse": "+∞",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Un cube garde le signe."
    ],
    "correction": "(−∞)³ = −∞."
   },
   {
    "enonce": "Calcule la limite de (3x² + 1)/(2x² + 5) quand x tend vers +∞ (fraction ou décimal).",
    "reponses": [
     "3/2"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Limite d'un quotient",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1/5",
      "type": "limite"
     },
     {
      "reponse": "2/3",
      "type": "inversion"
     },
     {
      "reponse": "0",
      "type": "limite"
     }
    ],
    "indices": [
     "Garde les termes de plus haut degré."
    ],
    "correction": "3x²/(2x²) = 3/2."
   },
   {
    "enonce": "La dérivée de f(x) = x/(x + 1) est…",
    "reponses": [
     "1/(x + 1)²"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivée d'un quotient",
    "source": "cahier",
    "choix": [
     "(2x + 1)/(x + 1)²",
     "−1/(x + 1)²",
     "1",
     "1/(x + 1)²"
    ],
    "erreurs": [
     {
      "reponse": "1",
      "type": "derivee"
     },
     {
      "reponse": "(2x + 1)/(x + 1)²",
      "type": "signe"
     },
     {
      "reponse": "−1/(x + 1)²",
      "type": "signe"
     }
    ],
    "indices": [
     "(u/v)' = (u'v − uv')/v²."
    ],
    "correction": "(x + 1 − x)/(x + 1)² = 1/(x + 1)².",
    "notion": "derivation"
   },
   {
    "enonce": "Une fonction dérivable en a est…",
    "reponses": [
     "continue en a"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Continuité",
    "source": "cahier",
    "choix": [
     "nulle en a",
     "croissante en a",
     "discontinue en a",
     "continue en a"
    ],
    "erreurs": [
     {
      "reponse": "nulle en a",
      "type": "cours"
     },
     {
      "reponse": "croissante en a",
      "type": "cours"
     },
     {
      "reponse": "discontinue en a",
      "type": "cours"
     }
    ],
    "indices": [
     "Dérivable entraîne continue."
    ],
    "correction": "Toute fonction dérivable en a est continue en a (la réciproque est fausse).",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x³ − 4x. Calcule f'(2).",
    "reponses": [
     "8"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Nombre dérivé",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "lecture"
     },
     {
      "reponse": "12",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "f'(x) = 3x² − 4."
    ],
    "correction": "f'(2) = 12 − 4 = 8.",
    "notion": "derivation"
   },
   {
    "enonce": "Si f'(x) > 0 sur un intervalle I, alors f est…",
    "reponses": [
     "strictement croissante sur I"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Dérivée et variations",
    "source": "cahier",
    "choix": [
     "décroissante sur I",
     "positive sur I",
     "strictement croissante sur I"
    ],
    "erreurs": [
     {
      "reponse": "positive sur I",
      "type": "cours"
     },
     {
      "reponse": "décroissante sur I",
      "type": "signe"
     }
    ],
    "indices": [
     "Le signe de f' donne le sens de variation."
    ],
    "correction": "f' > 0 sur I : f est strictement croissante sur I.",
    "notion": "derivation"
   },
   {
    "enonce": "La courbe de f(x) = (2x + 1)/(x − 4) a une asymptote verticale d'équation x = a. Que vaut a ?",
    "reponses": [
     "4"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Asymptote verticale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "-4",
      "type": "signe"
     },
     {
      "reponse": "-1/2",
      "type": "limite"
     }
    ],
    "indices": [
     "Quelle valeur annule le dénominateur ?"
    ],
    "correction": "x − 4 = 0 pour x = 4."
   },
   {
    "enonce": "f(x) = (x² − 4)/(x − 2) si x ≠ 2, et f(2) = k. Pour quelle valeur de k la fonction f est-elle continue en 2 ?",
    "reponses": [
     "4"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Continuité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "2",
      "type": "limite"
     }
    ],
    "indices": [
     "Simplifie le quotient."
    ],
    "correction": "f(x) = x + 2 pour x ≠ 2 ; la limite en 2 est 4."
   },
   {
    "enonce": "Calcule la limite de sin(3x)/x quand x tend vers 0.",
    "reponses": [
     "3"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Limite trigonométrique",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "limite"
     },
     {
      "reponse": "0",
      "type": "limite"
     },
     {
      "reponse": "1/3",
      "type": "inversion"
     }
    ],
    "indices": [
     "sin(X)/X tend vers 1 quand X tend vers 0."
    ],
    "correction": "sin(3x)/x = 3 × sin(3x)/(3x), qui tend vers 3."
   },
   {
    "enonce": "f(x) = x + 1 + 2/x. La droite y = x + b est asymptote oblique en +∞. Que vaut b ?",
    "reponses": [
     "1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Asymptote oblique",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "limite"
     },
     {
      "reponse": "0",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Que devient 2/x en +∞ ?"
    ],
    "correction": "2/x tend vers 0 : f(x) − (x + 1) tend vers 0, donc b = 1."
   },
   {
    "enonce": "f(x) = x + 1 + 2/x. Pour x > 0, la courbe est … la droite d'équation y = x + 1.",
    "reponses": [
     "au-dessus de"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Position par rapport à une asymptote",
    "source": "cahier",
    "choix": [
     "en dessous de",
     "au-dessus de",
     "confondue avec"
    ],
    "erreurs": [
     {
      "reponse": "en dessous de",
      "type": "signe"
     },
     {
      "reponse": "confondue avec",
      "type": "cours"
     }
    ],
    "indices": [
     "Étudie le signe de f(x) − (x + 1)."
    ],
    "correction": "f(x) − (x + 1) = 2/x > 0 pour x > 0 : la courbe est au-dessus."
   },
   {
    "enonce": "La dérivée de f(x) = √(2x + 1) est…",
    "reponses": [
     "1/√(2x + 1)"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Dérivée d'une composée",
    "source": "cahier",
    "choix": [
     "√2",
     "2√(2x + 1)",
     "1/(2√(2x + 1))",
     "1/√(2x + 1)"
    ],
    "erreurs": [
     {
      "reponse": "1/(2√(2x + 1))",
      "type": "derivee_composee"
     },
     {
      "reponse": "2√(2x + 1)",
      "type": "derivee"
     },
     {
      "reponse": "√2",
      "type": "derivee"
     }
    ],
    "indices": [
     "(√u)' = u'/(2√u)."
    ],
    "correction": "u' = 2 : f'(x) = 2/(2√(2x + 1)) = 1/√(2x + 1).",
    "notion": "derivation"
   },
   {
    "enonce": "f(x) = x³ − 3x. Pour quelle valeur positive de x a-t-on f'(x) = 0 ?",
    "reponses": [
     "1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Extremum",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "derivee"
     },
     {
      "reponse": "0",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "f'(x) = 3x² − 3."
    ],
    "correction": "3x² − 3 = 0 donne x² = 1 ; la valeur positive est 1."
   },
   {
    "enonce": "f(x) = x³ − 3x a un minimum local en x = 1. Quelle est sa valeur ?",
    "reponses": [
     "-2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Extremum",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1",
      "type": "lecture"
     },
     {
      "reponse": "0",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Calcule f(1)."
    ],
    "correction": "f(1) = 1 − 3 = −2."
   },
   {
    "enonce": "f est continue et strictement croissante sur [0 ; 2], f(0) = −1 et f(2) = 3. L'équation f(x) = 0 a…",
    "reponses": [
     "une seule solution dans [0 ; 2]"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Théorème des valeurs intermédiaires",
    "source": "cahier",
    "choix": [
     "aucune solution",
     "une infinité de solutions",
     "deux solutions",
     "une seule solution dans [0 ; 2]"
    ],
    "erreurs": [
     {
      "reponse": "aucune solution",
      "type": "cours"
     },
     {
      "reponse": "deux solutions",
      "type": "cours"
     },
     {
      "reponse": "une infinité de solutions",
      "type": "cours"
     }
    ],
    "indices": [
     "0 est entre f(0) et f(2), et f est strictement monotone."
    ],
    "correction": "Théorème de la bijection : une seule solution dans [0 ; 2]."
   },
   {
    "enonce": "f(x) = x² + 1. La tangente au point d'abscisse 1 a pour équation y = ax + b. Que vaut b ?",
    "reponses": [
     "0"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Tangente",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "signe"
     },
     {
      "reponse": "1",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "y = f'(1)(x − 1) + f(1)."
    ],
    "correction": "f(1) = 2 et f'(1) = 2 : y = 2(x − 1) + 2 = 2x, donc b = 0."
   },
   {
    "enonce": "La fonction f(x) = x³ − x est…",
    "reponses": [
     "impaire"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Parité",
    "source": "cahier",
    "choix": [
     "paire",
     "ni paire ni impaire",
     "impaire"
    ],
    "erreurs": [
     {
      "reponse": "paire",
      "type": "cours"
     },
     {
      "reponse": "ni paire ni impaire",
      "type": "cours"
     }
    ],
    "indices": [
     "Calcule f(−x)."
    ],
    "correction": "f(−x) = −x³ + x = −f(x) : f est impaire."
   },
   {
    "enonce": "La dérivée de f(x) = cos(2x) est…",
    "reponses": [
     "−2 sin(2x)"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Dérivée trigonométrique",
    "source": "cahier",
    "choix": [
     "2 sin(2x)",
     "sin(2x)",
     "−2 sin(2x)",
     "−sin(2x)"
    ],
    "erreurs": [
     {
      "reponse": "2 sin(2x)",
      "type": "signe"
     },
     {
      "reponse": "−sin(2x)",
      "type": "derivee_composee"
     },
     {
      "reponse": "sin(2x)",
      "type": "signe"
     }
    ],
    "indices": [
     "(cos u)' = −u' sin u."
    ],
    "correction": "u = 2x, u' = 2 : f'(x) = −2 sin(2x).",
    "notion": "derivation"
   },
   {
    "enonce": "Dans une feuille carrée de 12 cm de côté, on découpe un carré de côté x à chaque coin pour faire une boîte : V(x) = x(12 − 2x)², avec 0 < x < 6. Pour quelle valeur de x le volume est-il maximal, en cm ?",
    "reponses": [
     "2"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Optimisation",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "6",
      "type": "lecture"
     },
     {
      "reponse": "3",
      "type": "derivee"
     }
    ],
    "indices": [
     "V'(x) = (12 − 2x)(12 − 6x)."
    ],
    "correction": "V'(x) = 0 pour x = 2 (x = 6 est exclu) : x = 2 cm."
   },
   {
    "enonce": "Avec V(x) = x(12 − 2x)², quel est le volume maximal, en cm³ ?",
    "reponses": [
     "128"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Optimisation",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "64",
      "type": "oubli_etape"
     },
     {
      "reponse": "144",
      "type": "lecture"
     }
    ],
    "indices": [
     "Calcule V(2)."
    ],
    "correction": "V(2) = 2 × 8² = 128 cm³."
   }
  ],
  "Primitives et intégrales": [
   {
    "enonce": "F est une primitive de f sur I lorsque…",
    "reponses": [
     "F' = f sur I"
    ],
    "niveau": 1,
    "rubrique": "Cours",
    "competence": "Primitive",
    "source": "cahier",
    "choix": [
     "f' = F",
     "F' = f sur I",
     "F = f'",
     "F' = F"
    ],
    "erreurs": [
     {
      "reponse": "f' = F",
      "type": "inversion"
     },
     {
      "reponse": "F = f'",
      "type": "inversion"
     },
     {
      "reponse": "F' = F",
      "type": "cours"
     }
    ],
    "indices": [
     "On dérive la primitive."
    ],
    "correction": "F est une primitive de f si F' = f.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de f(x) = 6x² est…",
    "reponses": [
     "2x³"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Primitives usuelles",
    "source": "cahier",
    "choix": [
     "3x³",
     "6x³",
     "12x",
     "2x³"
    ],
    "erreurs": [
     {
      "reponse": "12x",
      "type": "derivee"
     },
     {
      "reponse": "6x³",
      "type": "primitive"
     },
     {
      "reponse": "3x³",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive de x² est x³/3."
    ],
    "correction": "6 × x³/3 = 2x³.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de f(x) = 1/x² sur ]0 ; +∞[ est…",
    "reponses": [
     "−1/x"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Primitives usuelles",
    "source": "cahier",
    "choix": [
     "−1/x",
     "ln(x²)",
     "−2/x³",
     "1/x"
    ],
    "erreurs": [
     {
      "reponse": "1/x",
      "type": "signe"
     },
     {
      "reponse": "−2/x³",
      "type": "derivee"
     },
     {
      "reponse": "ln(x²)",
      "type": "primitive"
     }
    ],
    "indices": [
     "Dérive −1/x pour vérifier."
    ],
    "correction": "(−1/x)' = 1/x².",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de cos x est…",
    "reponses": [
     "sin x"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Primitives usuelles",
    "source": "cahier",
    "choix": [
     "sin x",
     "−cos x",
     "−sin x"
    ],
    "erreurs": [
     {
      "reponse": "−sin x",
      "type": "signe"
     },
     {
      "reponse": "−cos x",
      "type": "primitive"
     }
    ],
    "indices": [
     "La dérivée de sin x est cos x."
    ],
    "correction": "(sin x)' = cos x.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de eˣ est…",
    "reponses": [
     "eˣ"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Primitives usuelles",
    "source": "cahier",
    "choix": [
     "xeˣ",
     "eˣ",
     "eˣ⁺¹/(x + 1)"
    ],
    "erreurs": [
     {
      "reponse": "xeˣ",
      "type": "primitive"
     },
     {
      "reponse": "eˣ⁺¹/(x + 1)",
      "type": "primitive"
     }
    ],
    "indices": [
     "eˣ est sa propre dérivée."
    ],
    "correction": "(eˣ)' = eˣ.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'intégrale de 0 à 3 de 2x dx.",
    "reponses": [
     "9"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Calcul d'une intégrale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "6",
      "type": "derivee"
     },
     {
      "reponse": "18",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive de 2x est x²."
    ],
    "correction": "3² − 0² = 9.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'intégrale de 1 à 4 de 5 dx.",
    "reponses": [
     "15"
    ],
    "niveau": 1,
    "rubrique": "Calcul",
    "competence": "Intégrale d'une constante",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "5",
      "type": "oubli_etape"
     },
     {
      "reponse": "20",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive de 5 est 5x."
    ],
    "correction": "5 × 4 − 5 × 1 = 15.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'intégrale de 0 à 1 de (3x² + 2x) dx.",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Calcul d'une intégrale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "8",
      "type": "derivee"
     },
     {
      "reponse": "5",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive est x³ + x²."
    ],
    "correction": "(1 + 1) − 0 = 2.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "F est la primitive de 2x + 1 telle que F(0) = 3. Calcule F(1).",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Primitive avec condition",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "oubli_etape"
     },
     {
      "reponse": "6",
      "type": "primitive"
     }
    ],
    "indices": [
     "F(x) = x² + x + C, avec F(0) = 3."
    ],
    "correction": "F(x) = x² + x + 3, donc F(1) = 5.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "L'intégrale de f sur [1 ; 5] vaut 20. Quelle est la valeur moyenne de f sur [1 ; 5] ?",
    "reponses": [
     "5"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Valeur moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "4",
      "type": "operation"
     },
     {
      "reponse": "20",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Divise par la longueur de l'intervalle."
    ],
    "correction": "20 ÷ (5 − 1) = 5.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Sur [a ; b], l'intégrale de f vaut 3 et celle de g vaut 5. Calcule l'intégrale de (2f − g).",
    "reponses": [
     "1"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Linéarité",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "11",
      "type": "signe"
     },
     {
      "reponse": "-2",
      "type": "operation"
     }
    ],
    "indices": [
     "Linéarité : 2 × 3 − 5."
    ],
    "correction": "6 − 5 = 1.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "L'intégrale de f de 0 à 2 vaut 4 et celle de 2 à 5 vaut 7. Calcule l'intégrale de f de 0 à 5.",
    "reponses": [
     "11"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Relation de Chasles",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "3",
      "type": "signe"
     },
     {
      "reponse": "28",
      "type": "operation"
     }
    ],
    "indices": [
     "Relation de Chasles."
    ],
    "correction": "4 + 7 = 11.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "L'intégrale de 1 à e² de (1/x) dx vaut…",
    "reponses": [
     "2"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Intégrale avec ln",
    "source": "cahier",
    "choix": [
     "e²",
     "2",
     "1 − 1/e²",
     "e² − 1"
    ],
    "erreurs": [
     {
      "reponse": "e²",
      "type": "primitive"
     },
     {
      "reponse": "e² − 1",
      "type": "primitive"
     },
     {
      "reponse": "1 − 1/e²",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive de 1/x sur ]0 ; +∞[ est ln x."
    ],
    "correction": "ln(e²) − ln 1 = 2 − 0 = 2.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de (2x + 1)³ est…",
    "reponses": [
     "(2x + 1)⁴/8"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Primitive d'une composée",
    "source": "cahier",
    "choix": [
     "6(2x + 1)²",
     "(2x + 1)⁴/4",
     "(2x + 1)⁴/8",
     "(2x + 1)⁴"
    ],
    "erreurs": [
     {
      "reponse": "(2x + 1)⁴/4",
      "type": "primitive"
     },
     {
      "reponse": "6(2x + 1)²",
      "type": "derivee"
     },
     {
      "reponse": "(2x + 1)⁴",
      "type": "primitive"
     }
    ],
    "indices": [
     "Dérive (2x + 1)⁴ : tu obtiens 8(2x + 1)³."
    ],
    "correction": "((2x + 1)⁴/8)' = 4 × 2 × (2x + 1)³/8 = (2x + 1)³.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une primitive de 2x/(x² + 1) est…",
    "reponses": [
     "ln(x² + 1)"
    ],
    "niveau": 2,
    "rubrique": "Calcul",
    "competence": "Primitive de u'/u",
    "source": "cahier",
    "choix": [
     "x² ln x",
     "2 ln x",
     "1/(x² + 1)",
     "ln(x² + 1)"
    ],
    "erreurs": [
     {
      "reponse": "1/(x² + 1)",
      "type": "primitive"
     },
     {
      "reponse": "2 ln x",
      "type": "primitive"
     },
     {
      "reponse": "x² ln x",
      "type": "primitive"
     }
    ],
    "indices": [
     "2x est la dérivée de x² + 1."
    ],
    "correction": "u'/u a pour primitive ln u (u > 0).",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'aire, en unités d'aire, entre la courbe de f(x) = x² et l'axe des abscisses sur [0 ; 3].",
    "reponses": [
     "9"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Calcul d'aire",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "27",
      "type": "primitive"
     },
     {
      "reponse": "6",
      "type": "derivee"
     }
    ],
    "indices": [
     "Une primitive de x² est x³/3."
    ],
    "correction": "27/3 − 0 = 9 u.a.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'intégrale de −1 à 0 de x dx.",
    "reponses": [
     "-1/2"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Signe d'une intégrale",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "1/2",
      "type": "signe"
     },
     {
      "reponse": "0",
      "type": "primitive"
     }
    ],
    "indices": [
     "Une primitive de x est x²/2."
    ],
    "correction": "0 − 1/2 = −1/2.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Calcule l'intégrale de 0 à ln 2 de eˣ dx.",
    "reponses": [
     "1"
    ],
    "niveau": 3,
    "rubrique": "Calcul",
    "competence": "Intégrale avec exponentielle",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "2",
      "type": "oubli_etape"
     },
     {
      "reponse": "0,69",
      "type": "primitive"
     }
    ],
    "indices": [
     "e^(ln 2) − e⁰."
    ],
    "correction": "2 − 1 = 1.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "Une moto roule à la vitesse v(t) = 2t + 3 (en m/s). Quelle distance parcourt-elle entre t = 0 et t = 4 s, en m ?",
    "reponses": [
     "28"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Distance parcourue",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "11",
      "type": "lecture"
     },
     {
      "reponse": "8",
      "type": "primitive"
     }
    ],
    "indices": [
     "Distance = intégrale de la vitesse."
    ],
    "correction": "[t² + 3t] de 0 à 4 = 16 + 12 = 28 m.",
    "notion": "derivees_usuelles"
   },
   {
    "enonce": "La température d'un four solaire est T(t) = 20 + 2t (°C) pour t de 0 à 5 h. Quelle est la température moyenne sur cette durée ?",
    "reponses": [
     "25"
    ],
    "niveau": 3,
    "rubrique": "Problème",
    "competence": "Valeur moyenne",
    "source": "cahier",
    "erreurs": [
     {
      "reponse": "30",
      "type": "lecture"
     },
     {
      "reponse": "125",
      "type": "oubli_etape"
     }
    ],
    "indices": [
     "Valeur moyenne = intégrale ÷ durée."
    ],
    "correction": "[20t + t²] de 0 à 5 = 125 ; 125 ÷ 5 = 25 °C.",
    "notion": "derivees_usuelles"
   }
  ]
 }
};
