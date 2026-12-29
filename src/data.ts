/** The house laundry rules. Edit this file to change an instruction; user-facing text stays in Italian. */

import type {LoadIconName} from './icons.tsx';

export type Item = {
  name: string;
  note?: string;
  /** Something to check before using the item. */
  warning?: string;
};

export type Choice = {value: number; note?: string};

export type Load = {
  id: string;
  name: string;
  icon: LoadIconName;
  /** True when the listed garments must not be washed together. */
  oneAtATime?: boolean;
  garments: string[];
  colors?: string;
  drumItems: Item[];
  products: Item[];
  noSoftener?: boolean;
  program: string;
  /** Durations in minutes, when the program has more than one. */
  durations?: number[];
  temperatures: Choice[];
  spinSpeeds: Choice[];
  /** Extra machine options, if this load needs any. */
  extras?: string[];
};

const BRA_BAG: Item = {
  name: 'Borsina triangolare grande',
  note: 'Per i reggiseni, mai liberi in lavatrice',
};
const EMBELLISHED_SHIRT_BAG: Item = {
  name: 'Borsina media',
  note: 'Per le magliette con i gingilli sul colletto',
};
const COLOR_CATCHER: Item = {name: 'Foglietto acchiappacolore'};
const DETERGENT: Item = {name: 'Detersivo'};
const LITTLE_DETERGENT: Item = {name: 'Detersivo', note: 'Poco poco'};
const SOFTENER: Item = {name: 'Ammorbidente'};
const DEGREASER: Item = {
  name: 'Sgrassatore',
  note: 'Da spruzzare sulle macchie',
  warning: 'Controlla che lo spruzzino sia sgrassatore',
};

const PRINT_TEMPERATURES: Choice[] = [
  {value: 30, note: 'Con stampe'},
  {value: 40, note: 'Senza stampe'},
];

export const LOADS: Load[] = [
  {
    id: 'linens',
    name: 'Biancheria e divise',
    icon: 'linens',
    garments: ['Lenzuola', 'Asciugamani', 'Intimo', 'Divisa pea', 'Canovacci'],
    colors: 'Solo chiari e bianchi',
    drumItems: [],
    products: [DETERGENT, SOFTENER, {name: 'Ace Gentile o Vanish', note: 'Uno dei due'}],
    program: 'Tutto a 60°',
    temperatures: [{value: 60}],
    spinSpeeds: [{value: 800}, {value: 1000}],
  },
  {
    id: 'mixed',
    name: 'Vestiti misti',
    icon: 'mixed',
    garments: [
      'Pantaloni',
      'Calzini',
      'Intimo',
      'Felpe e maglie',
      'Reggiseni chiari',
      'Magliette con gingilli',
    ],
    colors: 'Colori simili tra loro. Niente rossi: vanno con gli scuri',
    drumItems: [COLOR_CATCHER, BRA_BAG, EMBELLISHED_SHIRT_BAG],
    products: [DETERGENT, SOFTENER, DEGREASER],
    program: 'Misti',
    temperatures: PRINT_TEMPERATURES,
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'darks',
    name: 'Vestiti scuri',
    icon: 'darks',
    garments: [
      'Pantaloni',
      'Calzini',
      'Intimo',
      'Felpe e maglie',
      'Reggiseni',
      'Magliette con gingilli',
    ],
    colors: 'Nero, blu, grigio scuro e rosso',
    drumItems: [COLOR_CATCHER, BRA_BAG, EMBELLISHED_SHIRT_BAG],
    products: [
      {name: 'Detersivo per capi scuri', note: 'La bottiglia nera'},
      SOFTENER,
      DEGREASER,
    ],
    program: 'Capi scuri',
    temperatures: PRINT_TEMPERATURES,
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'refresh',
    name: 'Vestiti da rinfrescare',
    icon: 'refresh',
    oneAtATime: true,
    garments: ['T-shirt', 'Jeans'],
    colors: 'Dividi per tono: scuri e rossi, oppure chiari e tenui',
    drumItems: [EMBELLISHED_SHIRT_BAG],
    products: [DETERGENT, SOFTENER],
    program: '59 min',
    temperatures: [{value: 30}],
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'rugs',
    name: 'Tappeti e mocio',
    icon: 'rugs',
    garments: ['Tappeti', 'Mocio'],
    drumItems: [],
    products: [LITTLE_DETERGENT],
    noSoftener: true,
    program: 'Rapido',
    durations: [15, 30, 45],
    temperatures: [{value: 30}, {value: 40}],
    spinSpeeds: [
      {value: 800, note: 'Solo mocio'},
      {value: 1000, note: 'Con i tappeti'},
    ],
  },
  {
    id: 'shoes',
    name: 'Scarpe',
    icon: 'shoes',
    garments: ['Scarpe'],
    drumItems: [{name: 'Retina grande', note: 'Le scarpe vanno dentro la retina'}],
    products: [LITTLE_DETERGENT],
    noSoftener: true,
    program: 'Rapido',
    durations: [15, 30, 45],
    temperatures: [{value: 30}],
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'dog-bed',
    name: 'Cuccia del cane',
    icon: 'dogBed',
    garments: ['Cuccia del cane'],
    drumItems: [],
    products: [LITTLE_DETERGENT, {name: 'Disinfettante', note: 'Nella vaschetta'}, SOFTENER],
    program: 'Rapido',
    durations: [15, 30, 45],
    temperatures: [{value: 30}, {value: 40}],
    spinSpeeds: [{value: 800}],
  },
];
