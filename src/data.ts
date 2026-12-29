/** The house laundry rules. Edit this file to change an instruction; user-facing text stays in Italian. */

export type Item = {
  name: string;
  note?: string;
  /** Something to check before using the item. */
  warning?: string;
};

export type Garment = {
  name: string;
  /** What the drum needs when this garment is washed. */
  requires?: Item;
  /** Recommended spin speed when this garment is in the load. */
  spinSpeed?: number;
};

export type Choice = {value: number; note?: string};

export type Load = {
  id: string;
  name: string;
  examples: string;
  icon: 'bed' | 'shirt' | 'moon' | 'wind' | 'rug' | 'shoes' | 'paw';
  group: 'Vestiti e biancheria' | 'Casa e scarpe';
  /** True when the listed garments must not be washed together. */
  oneAtATime?: boolean;
  garments: Garment[];
  colors?: string;
  drumItems: Item[];
  products: Item[];
  noSoftener?: boolean;
  program: string;
  /** Durations in minutes to choose from, when the program has more than one. */
  durations?: number[];
  /** The first choice is the suggested one. */
  temperatures: Choice[];
  spinSpeeds: Choice[];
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
  warning: 'Controlla che lo spruzzino sia davvero quello dello sgrassatore',
};

const PRINT_TEMPERATURES: Choice[] = [
  {value: 30, note: 'Con stampe'},
  {value: 40, note: 'Senza stampe'},
];

export const LOADS: Load[] = [
  {
    id: 'linens',
    name: 'Biancheria e divise',
    examples: 'Lenzuola, asciugamani, canovacci',
    icon: 'bed',
    group: 'Vestiti e biancheria',
    garments: [
      {name: 'Lenzuola'},
      {name: 'Asciugamani'},
      {name: 'Intimo'},
      {name: 'Divisa pea'},
      {name: 'Canovacci'},
    ],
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
    examples: 'Colori simili, medio o molto sporchi',
    icon: 'shirt',
    group: 'Vestiti e biancheria',
    garments: [
      {name: 'Pantaloni'},
      {name: 'Calzini'},
      {name: 'Intimo'},
      {name: 'Felpe e maglie'},
      {name: 'Reggiseni chiari', requires: BRA_BAG},
      {name: 'Magliette con gingilli', requires: EMBELLISHED_SHIRT_BAG},
    ],
    colors: 'Colori simili tra loro. Niente rossi: vanno con gli scuri',
    drumItems: [COLOR_CATCHER],
    products: [DETERGENT, SOFTENER, DEGREASER],
    program: 'Misti',
    temperatures: PRINT_TEMPERATURES,
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'darks',
    name: 'Vestiti scuri',
    examples: 'Nero, blu, grigio scuro, rosso',
    icon: 'moon',
    group: 'Vestiti e biancheria',
    garments: [
      {name: 'Pantaloni'},
      {name: 'Calzini'},
      {name: 'Intimo'},
      {name: 'Felpe e maglie'},
      {name: 'Reggiseni', requires: BRA_BAG},
      {name: 'Magliette con gingilli', requires: EMBELLISHED_SHIRT_BAG},
    ],
    colors: 'Nero, blu, grigio scuro e rosso',
    drumItems: [COLOR_CATCHER],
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
    examples: 'T-shirt o jeans poco sporchi',
    icon: 'wind',
    group: 'Vestiti e biancheria',
    oneAtATime: true,
    garments: [
      {
        name: 'T-shirt',
        requires: {name: 'Borsina media', note: 'Solo per le magliette con i gingilli sul colletto'},
      },
      {name: 'Jeans'},
    ],
    colors: 'Dividi per tono: scuri e rossi, oppure chiari e tenui',
    drumItems: [],
    products: [DETERGENT, SOFTENER],
    program: '59 min',
    temperatures: [{value: 30}],
    spinSpeeds: [{value: 800}],
  },
  {
    id: 'rugs',
    name: 'Tappeti e mocio',
    examples: 'Si possono lavare insieme',
    icon: 'rug',
    group: 'Casa e scarpe',
    garments: [{name: 'Tappeti', spinSpeed: 1000}, {name: 'Mocio'}],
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
    examples: 'Nella retina grande',
    icon: 'shoes',
    group: 'Casa e scarpe',
    garments: [{name: 'Scarpe'}],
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
    examples: 'Con il disinfettante',
    icon: 'paw',
    group: 'Casa e scarpe',
    garments: [{name: 'Cuccia del cane'}],
    drumItems: [],
    products: [LITTLE_DETERGENT, {name: 'Disinfettante', note: 'Nella vaschetta'}, SOFTENER],
    program: 'Rapido',
    durations: [15, 30, 45],
    temperatures: [{value: 30}, {value: 40}],
    spinSpeeds: [{value: 800}],
  },
];

/** Optional extras: not part of the house rules, so none is preselected. */
export const EXTRA_OPTIONS = ['Prelavaggio', 'Extra risciacquo', 'Stiro facile', 'Partenza ritardata'];
