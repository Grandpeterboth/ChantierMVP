// Chantier-Focus — Logique Principale (Vanilla JS)

// --- BASE DE DONNÉES INITIALE (Extraite des notes ODT) ---
const defaultTasks = [
  {
    "id": "cui_5",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Faire plan avec évier et robinet à percer & kits & accessoires",
    "time": "15min",
    "energy": "Machine",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_6",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Couper plan",
    "time": "1-2h",
    "energy": "Machine",
    "deps": [
      "cui_5"
    ],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_7",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Fixer plan & silicone bordures",
    "time": "15min",
    "energy": "Coquille",
    "deps": [
      "cui_6"
    ],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_8",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Percer plan pour évier",
    "time": "15min",
    "energy": "Machine",
    "deps": [
      "cui_7"
    ],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_9",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Fixer l’évier & silicone",
    "time": "15min",
    "energy": "Normal",
    "deps": [
      "cui_8"
    ],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_10",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Percer pour robinet",
    "time": "1-2h",
    "energy": "Machine",
    "deps": [
      "cui_9"
    ],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_11",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Fixer robinet avec évacuation eau",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_10"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_12",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Barres rangement poeles",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_11"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_13",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Kit rangement éponge, savon",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_14",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Kit égouttoir",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_15",
    "zone": "Cuisine",
    "subzone": "Plan de travail",
    "name": "Petite étagère d’angle côté évier",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_18",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Vérifier prises courant avec tableau électrique et notes électricité",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "COUPE LE DISJONCTEUR. Pas de connerie avec le 220V.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_19",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Brancher frigo",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_18"
    ],
    "courses": false,
    "store": "other",
    "coach": "COUPE LE DISJONCTEUR. Pas de connerie avec le 220V.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_20",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Acheter Lave-linge bon coin",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "lbc",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_21",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Trouver panneau pour séparer évier et lave-linge",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_22",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Choisir entre new metod et restore ancien",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "ikea",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_23",
    "zone": "Cuisine",
    "subzone": "Aménagement Bas",
    "name": "Brancher lave-linge et tester évacuation avec robinet ouvert",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "COUPE LE DISJONCTEUR. Pas de connerie avec le 220V.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_26",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Faire le plan, yc électricité (voir notes)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_27",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Peindre placards en blanc",
    "time": "Journee",
    "energy": "Machine",
    "deps": [
      "cui_26"
    ],
    "courses": false,
    "store": "other",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_28",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Remonter placards (au dessus planche 30 cm) avec fixations",
    "time": "15min",
    "energy": "Coquille",
    "deps": [
      "cui_27"
    ],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_29",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Fixer placards (32 cm)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_30",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Ajuster planche",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_31",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Fixer planche (laisser 2 cm pour ajuster avec placards)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [
      "cui_30"
    ],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_32",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Fixer hotte",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_31"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_33",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Brancher hotte",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_32"
    ],
    "courses": false,
    "store": "other",
    "coach": "COUPE LE DISJONCTEUR. Pas de connerie avec le 220V.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_34",
    "zone": "Cuisine",
    "subzone": "Rangements hauts",
    "name": "Mettre luminaire (cf. spéc technique)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_37",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Faire le plan",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_38",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Retirer barre de seuil",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_37"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_39",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Acheter lino et le fixer au sol (carrelage + zone cuisine)",
    "time": "1-2h",
    "energy": "Machine",
    "deps": [
      "cui_38"
    ],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_40",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Remettre barre de seuil",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "cui_39"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_41",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Finir goulotte",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_42",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Enjoliver goulotte (peinture, colle et lissage)",
    "time": "Journee",
    "energy": "Machine",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_43",
    "zone": "Cuisine",
    "subzone": "Sol",
    "name": "Repeindre propre jusqu’au niveau seuil (avec scotch masquage)",
    "time": "Journee",
    "energy": "Machine",
    "deps": [
      "cui_42"
    ],
    "courses": false,
    "store": "other",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_46",
    "zone": "Cuisine",
    "subzone": "Autres",
    "name": "Desserte roulante",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_47",
    "zone": "Cuisine",
    "subzone": "Autres",
    "name": "Repeindre petit meuble en blanc ou en retrouver un d’occase",
    "time": "Journee",
    "energy": "Machine",
    "deps": [],
    "courses": true,
    "store": "lbc",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cui_48",
    "zone": "Cuisine",
    "subzone": "Autres",
    "name": "Bac pour couverts et boites rangement",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_53",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Joints : fond de joint à enfoncer",
    "time": "15min",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_54",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Découper cornières",
    "time": "1-2h",
    "energy": "Machine",
    "deps": [
      "sal_53"
    ],
    "courses": false,
    "store": "other",
    "coach": "Attention à la découpe ! Concentre-toi.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_55",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Fixer cornières avec silicone",
    "time": "15min",
    "energy": "Normal",
    "deps": [
      "sal_54"
    ],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_56",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Silicone sur autres zones",
    "time": "15min",
    "energy": "Normal",
    "deps": [
      "sal_55"
    ],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_57",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Rideau de douche new",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_58",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Changer robinet et / ou flexibles robinet",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_59",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Fixer support pour pommeau douche + silicone",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_60",
    "zone": "Salle de bain",
    "subzone": "Baignoire",
    "name": "Changer barre de seuil",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_63",
    "zone": "Salle de bain",
    "subzone": "Lavabo",
    "name": "Fixer lavabo + silicone",
    "time": "15min",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Dégraisse bien avant. Lisse au doigt avec du produit vaisselle.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_64",
    "zone": "Salle de bain",
    "subzone": "Lavabo",
    "name": "Remettre miroir",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "sal_63"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_65",
    "zone": "Salle de bain",
    "subzone": "Lavabo",
    "name": "Monter luminaire aux normes",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_68",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Faire le plan (reprendre photos)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_69",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Débloquer vis charnière placard",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "sal_68"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_70",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Remettre barre fixation placard",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_71",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Remettre des supports pour serviettes à gauche et devant",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_72",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Trouver petit meuble à roulette de rangement",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_73",
    "zone": "Salle de bain",
    "subzone": "Rangements",
    "name": "Boucher trous inutiles",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "sal_72"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_76",
    "zone": "Salle de bain",
    "subzone": "Autres",
    "name": "Repeindre porte",
    "time": "Journee",
    "energy": "Machine",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_77",
    "zone": "Salle de bain",
    "subzone": "Autres",
    "name": "Remonter la porte",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "sal_76"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "sal_78",
    "zone": "Salle de bain",
    "subzone": "Autres",
    "name": "Vérifier porte cogne pas et si retrouve pas butée",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_81",
    "zone": "Pièce",
    "subzone": "",
    "name": "Faire le plan",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_82",
    "zone": "Pièce",
    "subzone": "",
    "name": "Acheter matelas",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_83",
    "zone": "Pièce",
    "subzone": "",
    "name": "Refaire prises électriques pendantes",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "COUPE LE DISJONCTEUR. Pas de connerie avec le 220V.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_84",
    "zone": "Pièce",
    "subzone": "",
    "name": "Tester éligibilité fonctionnement wifi",
    "time": "1-2h",
    "energy": "Normal",
    "deps": [
      "piè_83"
    ],
    "courses": false,
    "store": "other",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_85",
    "zone": "Pièce",
    "subzone": "",
    "name": "Fixer boîtier (presta réinstalle boîtier)",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_86",
    "zone": "Pièce",
    "subzone": "",
    "name": "Avoir un meuble billy même taille",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "ikea",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_87",
    "zone": "Pièce",
    "subzone": "",
    "name": "Avoir un meuble escalier (le repeindre?)",
    "time": "Journee",
    "energy": "Machine",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Bâche tout avant. C'est chiant mais ça t'évitera de gratter le sol pendant 2 jours.",
    "checklist": [],
    "done": false
  },
  {
    "id": "piè_88",
    "zone": "Pièce",
    "subzone": "",
    "name": "Buttée pour porte couloir / pièce",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Concentre-toi et fais ça bien.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cou_91",
    "zone": "Couloir",
    "subzone": "",
    "name": "Faire le plan",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": false,
    "store": "other",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  },
  {
    "id": "cou_92",
    "zone": "Couloir",
    "subzone": "",
    "name": "Remettre une planche fine pour cacher fils et petits rangements",
    "time": "15min",
    "energy": "Coquille",
    "deps": [],
    "courses": true,
    "store": "brico",
    "coach": "Pose les choses sur papier. Ça libère la charge mentale.",
    "checklist": [],
    "done": false
  }
];

// --- GESTION DE L'ÉTAT ---
let state = {
  tasks: [],
  activeFocus: null,
  lastSkippedTask: null
};

// --- INITIALISATION ---
function init() {
  const savedData = localStorage.getItem('chantier_focus_data');
  if (savedData) {
    try {
      state.tasks = JSON.parse(savedData);
    } catch(e) {
      state.tasks = JSON.parse(JSON.stringify(defaultTasks));
    }
  } else {
    state.tasks = JSON.parse(JSON.stringify(defaultTasks));
  }
  
  // JSON Editor setup
  document.getElementById('json-textarea').value = JSON.stringify(state.tasks, null, 2);
  
  updateGlobalProgress();
  renderDashboard();
  renderCourses();
}

function saveData() {
  localStorage.setItem('chantier_focus_data', JSON.stringify(state.tasks));
  document.getElementById('json-textarea').value = JSON.stringify(state.tasks, null, 2);
  updateGlobalProgress();
  renderDashboard();
  renderCourses();
}

// --- UTILITAIRES ---
// Vérifie si toutes les dépendances d'une tâche sont "done"
function isTaskUnlocked(task) {
  if (!task.deps || task.deps.length === 0) return true;
  for (let depId of task.deps) {
    const parent = state.tasks.find(t => t.id === depId);
    if (parent && !parent.done) return false;
  }
  return true;
}

// --- LOGIQUE FOCUS ---
function getSelectedEnergy() {
  return document.querySelector('input[name="focus-energy"]:checked').value;
}

function getSelectedTime() {
  return document.querySelector('input[name="focus-time"]:checked').value;
}

function generateFocusTask() {
  const energy = getSelectedEnergy();
  const time = getSelectedTime();
  
  // Filtre : Non terminées, déverrouillées, et non-courses (on garde le focus pour les travaux réels)
  // Pour le TDA : si énergie = Coquille, on peut inclure les courses passives.
  let candidates = state.tasks.filter(t => !t.done && isTaskUnlocked(t));
  
  if (energy !== 'Coquille') {
    candidates = candidates.filter(t => !t.courses);
  }

  // Anti-boucle: On exclut la dernière tâche refusée si on a d'autres options
  if (state.lastSkippedTask) {
    const candidatesWithoutSkipped = candidates.filter(t => t.id !== state.lastSkippedTask);
    if (candidatesWithoutSkipped.length > 0) {
      candidates = candidatesWithoutSkipped;
    }
  }
  
  // Tri pour correspondre à l'énergie/temps (priorité absolue à la correspondance exacte)
  let perfectMatches = candidates.filter(t => t.energy === energy && t.time === time);
  let energyMatches = candidates.filter(t => t.energy === energy);
  
  let chosenTask = null;
  if (perfectMatches.length > 0) {
    chosenTask = perfectMatches[Math.floor(Math.random() * perfectMatches.length)];
  } else if (energyMatches.length > 0) {
    chosenTask = energyMatches[Math.floor(Math.random() * energyMatches.length)];
  } else if (candidates.length > 0) {
    // Fallback: donner n'importe quoi de dispo
    chosenTask = candidates[Math.floor(Math.random() * candidates.length)];
  }
  
  if (!chosenTask) {
    alert("Gérard : 'T'as tout fini dans cette catégorie d'énergie ! Ou alors t'es bloqué. Regarde ton tableau de bord.'");
    return;
  }
  
  state.activeFocus = chosenTask;
  renderActiveFocus();
}

function renderActiveFocus() {
  document.getElementById('focus-selector-card').classList.add('hidden');
  document.getElementById('active-focus-card').classList.remove('hidden');
  
  const task = state.activeFocus;
  document.getElementById('focus-task-title').innerText = task.name;
  document.getElementById('focus-task-zone').innerText = task.zone;
  document.getElementById('focus-task-energy-badge').innerText = `⚡ ${task.energy}`;
  document.getElementById('focus-task-time-badge').innerText = `⏱️ ${task.time}`;
  
  if (task.courses) {
    const sameStoreTasks = state.tasks.filter(t => !t.done && t.courses && t.store === task.store);
    const storeCount = sameStoreTasks.length;
    const storeName = task.store === 'brico' ? 'au Magasin Brico' : (task.store === 'lbc' ? 'sur Le Bon Coin' : 'en Ligne/Autres');
    
    if (storeCount > 1) {
      document.getElementById('focus-task-coach-tip').innerHTML = `
        <strong style="color:var(--danger)">Gérard : Stoppe tout !</strong> Tu as <strong>${storeCount - 1} autre(s) article(s)</strong> à acheter ${storeName}.<br>
        Ne pars pas juste pour ça. <br><br>
        👉 <a href="#" onclick="switchTab('courses'); cancelFocus(); return false;" style="color:var(--primary); font-weight:bold;">Ouvre le Mode Courses pour tout grouper.</a>
      `;
    } else {
      document.getElementById('focus-task-coach-tip').innerText = `"${task.coach}"`;
    }
  } else {
    document.getElementById('focus-task-coach-tip').innerText = `"${task.coach}"`;
  }
  
  const listEl = document.getElementById('focus-safety-list');
  listEl.innerHTML = '';
  
  if (task.checklist && task.checklist.length > 0) {
    task.checklist.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <label class="checkbox-container">
          <input type="checkbox" class="safety-item" onchange="checkFocusValidation()">
          <span class="custom-checkbox"></span>
          <span class="safety-text">${item}</span>
        </label>
      `;
      listEl.appendChild(li);
    });
  } else {
    listEl.innerHTML = `
      <li>
        <label class="checkbox-container">
          <input type="checkbox" class="safety-item" onchange="checkFocusValidation()">
          <span class="custom-checkbox"></span>
          <span class="safety-text">Je suis mentalement prêt à m'y mettre.</span>
        </label>
      </li>
    `;
  }
  
  checkFocusValidation(); // Désactiver le bouton par défaut
}

function checkFocusValidation() {
  const checkboxes = document.querySelectorAll('.safety-item');
  const allChecked = Array.from(checkboxes).every(cb => cb.checked);
  document.getElementById('btn-complete-focus').disabled = !allChecked;
}

function completeFocusTask() {
  if (!state.activeFocus) return;
  
  const taskObj = state.tasks.find(t => t.id === state.activeFocus.id);
  if (taskObj) taskObj.done = true;
  
  saveData();
  
  document.getElementById('celebration-modal').classList.add('active');
  
  setTimeout(() => {
    cancelFocus();
  }, 1000); // Laisse l'utilisateur fermer manuellement, ou auto close
}

function closeCelebration() {
  document.getElementById('celebration-modal').classList.remove('active');
  cancelFocus();
}

function skipFocusTask() {
  if (state.activeFocus) {
    state.lastSkippedTask = state.activeFocus.id;
  }
  generateFocusTask();
}

function cancelFocus() {
  state.activeFocus = null;
  state.lastSkippedTask = null;
  document.getElementById('active-focus-card').classList.add('hidden');
  document.getElementById('focus-selector-card').classList.remove('hidden');
}


// --- LOGIQUE DASHBOARD ---
function renderDashboard() {
  const zones = [
    { match: "cuisine", listId: "list-cuisine", badgeId: "badge-progress-cuisine", fillId: "progress-fill-cuisine" },
    { match: "salle de bain", listId: "list-sdb", badgeId: "badge-progress-sdb", fillId: "progress-fill-sdb" },
    { match: "pièce", listId: "list-piece", badgeId: "badge-progress-piece", fillId: "progress-fill-piece" },
    { match: "couloir", listId: "list-couloir", badgeId: "badge-progress-couloir", fillId: "progress-fill-couloir" }
  ];
  
  zones.forEach(zoneMap => {
    const listEl = document.getElementById(zoneMap.listId);
    if (!listEl) return;
    
    listEl.innerHTML = '';
    
    const zoneTasks = state.tasks.filter(t => t.zone && t.zone.toLowerCase().includes(zoneMap.match));
    const total = zoneTasks.length;
    const done = zoneTasks.filter(t => t.done).length;
    
    // Update zone progress
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    
    const badgeEl = document.getElementById(zoneMap.badgeId);
    const fillEl = document.getElementById(zoneMap.fillId);
    if (badgeEl) badgeEl.innerText = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    
    // Render tasks
    zoneTasks.forEach(task => {
      const unlocked = isTaskUnlocked(task);
      const isLocked = !unlocked && !task.done;
      
      const div = document.createElement('div');
      div.className = `task-item ${task.done ? 'done' : ''} ${isLocked ? 'locked' : ''}`;
      
      let badgeHTML = '';
      if (isLocked) badgeHTML += '<span class="badge-locked">🔒 Bloqué</span>';
      else if (task.courses) badgeHTML += '<span class="badge-courses">🛒 Achats</span>';
      
      badgeHTML += `<span class="badge-energy">${task.energy}</span>`;
      badgeHTML += `<span class="badge-time">${task.time}</span>`;
      
      div.innerHTML = `
        <button class="task-checkbox-btn" onclick="toggleTaskStatus('${task.id}')">
          ${task.done ? '✓' : ''}
        </button>
        <div class="task-content">
          <div class="task-title">${task.name}</div>
          <div class="task-info-bar">${badgeHTML}</div>
        </div>
      `;
      listEl.appendChild(div);
    });
  });
}

function toggleTaskStatus(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  
  if (!task.done && !isTaskUnlocked(task)) {
    alert("Gérard : 'T'essaies de griller les étapes ? Fais les tâches requises avant.'");
    return;
  }
  
  task.done = !task.done;
  saveData();
}

function updateGlobalProgress() {
  const total = state.tasks.length;
  const done = state.tasks.filter(t => t.done).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  
  document.getElementById('global-percent').innerText = `${pct}%`;
  document.getElementById('global-ratio').innerText = `${done}/${total} tâches`;
  document.getElementById('global-progress-bar').style.width = `${pct}%`;
}


// --- LOGIQUE MODE COURSES ---
function renderCourses() {
  const lists = {
    brico: document.getElementById('courses-store-brico'),
    lbc: document.getElementById('courses-store-lbc'),
    other: document.getElementById('courses-store-other')
  };
  
  for (let key in lists) lists[key].innerHTML = '';
  
  const courseTasks = state.tasks.filter(t => t.courses);
  
  courseTasks.forEach(task => {
    const list = lists[task.store] || lists['other'];
    const unlocked = isTaskUnlocked(task);
    
    const div = document.createElement('li');
    div.className = `course-item ${task.done ? 'purchased' : ''}`;
    
    let badgeHTML = '';
    if (task.done) {
      badgeHTML = `<span class="course-item-badge future">Acheté</span>`;
    } else if (unlocked) {
      badgeHTML = `<span class="course-item-badge blocking">Bloquant (Urgent)</span>`;
    } else {
      badgeHTML = `<span class="course-item-badge future">Plus tard</span>`;
    }
    
    div.innerHTML = `
      <div class="course-item-info">
        ${badgeHTML}
        <span class="course-item-name">${task.name}</span>
      </div>
      <button class="course-item-check" onclick="toggleTaskStatus('${task.id}')">
        ${task.done ? '✓' : ''}
      </button>
    `;
    
    list.appendChild(div);
  });
}


// --- CONFIGURATION / JSON ---
function saveJSONData() {
  try {
    const text = document.getElementById('json-textarea').value;
    const parsed = JSON.parse(text);
    state.tasks = parsed;
    saveData();
    const status = document.getElementById('json-status');
    status.innerText = "✓ Sauvegardé avec succès";
    status.className = "status-msg success";
    setTimeout(() => { status.innerText = ""; }, 3000);
  } catch (e) {
    const status = document.getElementById('json-status');
    status.innerText = "❌ Erreur JSON : " + e.message;
    status.className = "status-msg error";
  }
}

function exportJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.tasks, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", "chantier_tasks_export.json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed)) {
        state.tasks = parsed;
        saveData();
        alert("JSON importé avec succès ! " + parsed.length + " tâches chargées.");
      } else {
        alert("Erreur: Le JSON doit être un tableau de tâches.");
      }
    } catch(err) {
      alert("Erreur de lecture du JSON: " + err.message);
    }
  };
  reader.readAsText(file);
}

function quickAddTask() {
  const nameInput = document.getElementById('quick-add-name');
  const zoneInput = document.getElementById('quick-add-zone');
  
  const name = nameInput.value.trim();
  const zone = zoneInput.value;
  
  if (!name) {
    alert("Gérard : 'Faut lui donner un nom à ta tâche, sinon on va pas aller loin.'");
    return;
  }
  
  const newTask = {
    id: "quick_" + Date.now(),
    zone: zone,
    subzone: "Ajout rapide",
    name: name,
    time: "15min",
    energy: "Normal",
    deps: [],
    courses: false,
    store: "other",
    coach: "Gère ça tranquillement. Pas de précipitation.",
    checklist: [],
    done: false
  };
  
  state.tasks.push(newTask);
  saveData(); // Sauvegarde et met à jour l'UI + JSON
  
  nameInput.value = '';
  const status = document.getElementById('json-status');
  status.innerText = "✓ Tâche ajoutée !";
  status.className = "status-msg success";
  setTimeout(() => { status.innerText = ""; }, 3000);
}

function resetChantier() {
  if (confirm("Gérard: 'Tu veux vraiment effacer toute ta progression ?'")) {
    state.tasks.forEach(t => t.done = false);
    saveData();
    alert("Progression remise à zéro.");
  }
}

function loadDefaultTasks() {
  if (confirm("Gérard: 'Ça va écraser tes modifications. Sûr ?'")) {
    state.tasks = JSON.parse(JSON.stringify(defaultTasks));
    saveData();
    alert("Base par défaut restaurée.");
  }
}


// --- NAVIGATION ONGLET ---
function switchTab(tabId) {
  // Update Buttons
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-tab-' + tabId).classList.add('active');
  
  // Update Content
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  
  // Rendu spécifique si besoin
  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'courses') renderCourses();
}

// Lancement
window.onload = init;
