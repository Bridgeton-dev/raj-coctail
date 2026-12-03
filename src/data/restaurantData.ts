export interface Dish {
  id: string;
  name: string;
  titleTop: string;
  titleBottom: string;
  category: 'To start' | 'From the wok' | 'From the roast' | 'Noodles & rice' | 'Something sweet';
  price: number;
  veg: boolean;
  description: string;
  image: string;
  ingredients: { label: string; emoji: string; tx: string; ty: string; rot: string }[];
}

export interface ComboDeal {
  id: string;
  tag: string;
  category: string;
  title: string;
  subtitle: string;
  rating: string;
  reviews: string;
  oldPrice: number;
  price: number;
  image: string;
}

export interface DiningStrip {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export interface CocktailItem {
  id: string;
  num: string;
  name: string;
  notes: string;
  price: number;
  image: string;
}

export interface OfferSlide {
  id: string;
  scriptTop: string;
  titleMain: string;
  titleSub: string;
  scriptBottom: string;
  discountLabel: string;
  discountValue: string;
  cta: string;
  image: string;
}

export interface BookSpread {
  id: string;
  chip: string;
  chapterNum: string;
  chapterTitle: string;
  chineseChar: string;
  subtitle: string;
  leftImage: string;
  leftHeadline: string;
  leftBody: string;
  items: {
    name: string;
    desc: string;
    price: number;
    veg: boolean;
  }[];
}

export interface MoodNight {
  id: string;
  dayPill: string;
  title: string;
  when: string;
  description: string;
  image: string;
  tilt: string;
}

export interface SeatZone {
  id: string;
  name: string;
  capacity: string;
  image: string;
}

export const BRAND = {
  name: 'RAJ COCKTAIL',
  short: 'RAJ',
  tagline: 'CHINESE KITCHEN & COCKTAIL BAR',
  location: 'BY THE SEA · GOA & MUMBAI',
  openHours: {
    openHour: 12,
    closeHour: 23,
    closeMinute: 30,
    closedDays: [1], // Monday closed for maintenance (0 = Sun, 1 = Mon)
  },
};

export const TICKER_ITEMS = [
  'SUNSET TABLES OPEN FROM 5:45 PM',
  'PRIVATE BEACH CABANAS FOR CELEBRATIONS',
  'TEA PAIRING MENU NOW POURING',
  'LIVE WOK STATION EVERY EVENING',
  'DIM SUM BRUNCH · SATURDAY & SUNDAY',
  'SIGNATURE SICHUAN COCKTAILS UNTIL MIDNIGHT',
];

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'xlb',
    name: 'Truffle Xiao Long Bao',
    titleTop: 'TRUFFLE XIAO',
    titleBottom: 'LONG BAO',
    category: 'To start',
    price: 595,
    veg: false,
    description: 'Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      { label: 'Black Truffle', emoji: '🍄', tx: '-135px', ty: '-95px', rot: '-18deg' },
      { label: 'Ginger', emoji: '🫚', tx: '130px', ty: '-85px', rot: '22deg' },
      { label: 'Scallion', emoji: '🧅', tx: '-145px', ty: '75px', rot: '14deg' },
      { label: 'Chilli Oil', emoji: '🌶️', tx: '125px', ty: '90px', rot: '-25deg' },
    ],
  },
  {
    id: 'wontons',
    name: 'Red Oil Wontons',
    titleTop: 'RED OIL',
    titleBottom: 'WONTONS',
    category: 'To start',
    price: 475,
    veg: false,
    description: 'Silky wontons in glossy Sichuan chilli oil and black vinegar, crushed peanuts, sesame.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      { label: 'Dried Chilli', emoji: '🌶️', tx: '-130px', ty: '-100px', rot: '-20deg' },
      { label: 'Roasted Peanuts', emoji: '🥜', tx: '135px', ty: '-75px', rot: '18deg' },
      { label: 'Garlic', emoji: '🧄', tx: '-140px', ty: '80px', rot: '12deg' },
      { label: 'Star Anise', emoji: '✳️', tx: '125px', ty: '95px', rot: '-15deg' },
    ],
  },
  {
    id: 'kungpao',
    name: 'Kung Pao Prawns',
    titleTop: 'KUNG PAO',
    titleBottom: 'PRAWNS',
    category: 'From the wok',
    price: 895,
    veg: false,
    description: 'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',
    image: '/images/dishes/kungpao.jpg',
    ingredients: [
      { label: 'Sichuan Chilli', emoji: '🌶️', tx: '-140px', ty: '-90px', rot: '-24deg' },
      { label: 'Cashews', emoji: '🥜', tx: '135px', ty: '-85px', rot: '20deg' },
      { label: 'Lime', emoji: '🍋', tx: '-130px', ty: '90px', rot: '15deg' },
      { label: 'Garlic', emoji: '🧄', tx: '135px', ty: '80px', rot: '-18deg' },
    ],
  },
  {
    id: 'greens',
    name: 'Wok Charred Pak Choi',
    titleTop: 'WOK CHARRED',
    titleBottom: 'PAK CHOI',
    category: 'From the wok',
    price: 425,
    veg: true,
    description: 'Fire-tossed baby pak choi with blistered edges, golden fried garlic and dried red chillies.',
    image: '/images/dishes/greens.jpg',
    ingredients: [
      { label: 'Crispy Garlic', emoji: '🧄', tx: '-135px', ty: '-90px', rot: '-15deg' },
      { label: 'Pak Choi', emoji: '🥬', tx: '130px', ty: '-95px', rot: '22deg' },
      { label: 'Red Chilli', emoji: '🌶️', tx: '-135px', ty: '85px', rot: '18deg' },
      { label: 'Sesame', emoji: '🌿', tx: '130px', ty: '85px', rot: '-12deg' },
    ],
  },
  {
    id: 'duck',
    name: 'Cantonese Roast Duck',
    titleTop: 'CANTONESE',
    titleBottom: 'ROAST DUCK',
    category: 'From the roast',
    price: 1295,
    veg: false,
    description: 'Mahogany lacquered skin fanned in an arc, house plum sauce, cucumber and spring-onion batons.',
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      { label: 'Star Anise', emoji: '✳️', tx: '-135px', ty: '-95px', rot: '-20deg' },
      { label: 'Plum Glaze', emoji: '🍑', tx: '135px', ty: '-80px', rot: '16deg' },
      { label: 'Cucumber', emoji: '🥒', tx: '-140px', ty: '80px', rot: '12deg' },
      { label: 'Ginger', emoji: '🫚', tx: '130px', ty: '90px', rot: '-22deg' },
    ],
  },
  {
    id: 'dandan',
    name: 'Dan Dan Noodles',
    titleTop: 'DAN DAN',
    titleBottom: 'NOODLES',
    category: 'Noodles & rice',
    price: 545,
    veg: false,
    description: 'Hand-pulled wheat noodles in red chilli-sesame sauce, crispy minced chicken, peanuts & bok choy.',
    image: '/images/dishes/dandan.jpg',
    ingredients: [
      { label: 'Chilli Sesame', emoji: '🌶️', tx: '-135px', ty: '-90px', rot: '-16deg' },
      { label: 'Peanuts', emoji: '🥜', tx: '135px', ty: '-85px', rot: '24deg' },
      { label: 'Bok Choy', emoji: '🥬', tx: '-130px', ty: '90px', rot: '10deg' },
      { label: 'Scallion', emoji: '🧅', tx: '130px', ty: '85px', rot: '-18deg' },
    ],
  },
  {
    id: 'friedrice',
    name: 'XO Prawn Fried Rice',
    titleTop: 'XO PRAWN',
    titleBottom: 'FRIED RICE',
    category: 'Noodles & rice',
    price: 675,
    veg: false,
    description: 'Smoky golden jasmine rice tossed at 400° with egg, sweet pink prawns and house XO sauce.',
    image: '/images/dishes/friedrice.jpg',
    ingredients: [
      { label: 'XO Sauce', emoji: '🌶️', tx: '-140px', ty: '-85px', rot: '-22deg' },
      { label: 'Lime Wedge', emoji: '🍋', tx: '135px', ty: '-90px', rot: '18deg' },
      { label: 'Garlic', emoji: '🧄', tx: '-130px', ty: '85px', rot: '14deg' },
      { label: 'Coriander', emoji: '🌿', tx: '135px', ty: '80px', rot: '-14deg' },
    ],
  },
  {
    id: 'mango',
    name: 'Mango Pomelo Sago',
    titleTop: 'MANGO POMELO',
    titleBottom: 'SAGO',
    category: 'Something sweet',
    price: 395,
    veg: true,
    description: 'Chilled Alphonso mango cream with pearl sago, ruby pomelo sacs, diced mango and fresh mint.',
    image: '/images/dishes/mango.jpg',
    ingredients: [
      { label: 'Alphonso Mango', emoji: '🥭', tx: '-130px', ty: '-90px', rot: '-15deg' },
      { label: 'Pomelo', emoji: '🍊', tx: '135px', ty: '-85px', rot: '20deg' },
      { label: 'Fresh Mint', emoji: '🌿', tx: '-135px', ty: '80px', rot: '16deg' },
      { label: 'Lime Zest', emoji: '🍋', tx: '125px', ty: '90px', rot: '-20deg' },
    ],
  },
];

export const EXTRA_TABLE_DISHES: Dish[] = [
  {
    id: 'springrolls',
    name: 'Crispy Spring Rolls',
    titleTop: 'CRISPY',
    titleBottom: 'SPRING ROLLS',
    category: 'To start',
    price: 345,
    veg: true,
    description: 'Golden rolls of cabbage, carrot and glass noodles with house sweet chilli dip.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
    ingredients: [],
  },
  {
    id: 'hargow',
    name: 'Prawn Har Gow',
    titleTop: 'PRAWN',
    titleBottom: 'HAR GOW',
    category: 'To start',
    price: 495,
    veg: false,
    description: 'Translucent crystal-skin dumplings filled with whole prawn and crisp bamboo shoot.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80',
    ingredients: [],
  },
  {
    id: 'charsiu',
    name: 'Honey Char Siu',
    titleTop: 'HONEY',
    titleBottom: 'CHAR SIU',
    category: 'From the roast',
    price: 845,
    veg: false,
    description: 'Slow-roasted glazed belly slices with charred edges and pickled mustard greens.',
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
    ingredients: [],
  },
  {
    id: 'blacksesame',
    name: 'Black Sesame Tart',
    titleTop: 'BLACK SESAME',
    titleBottom: 'TART',
    category: 'Something sweet',
    price: 365,
    veg: true,
    description: 'Toasted black sesame custard in a crisp butter shell with salted yuzu cream.',
    image: '/images/dishes/mango.jpg',
    ingredients: [],
  },
];

export const ALL_DISHES: Dish[] = [...SIGNATURE_DISHES, ...EXTRA_TABLE_DISHES];

export const COMBO_DEALS: ComboDeal[] = [
  {
    id: 'combo-dimsum',
    tag: "CHEF'S PICK",
    category: 'STEAMER',
    title: 'DIM SUM PARTY BOX',
    subtitle: '4 baskets · 2 teas · for 2',
    rating: '4.9',
    reviews: '3.8K',
    oldPrice: 2180,
    price: 1690,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'combo-duck',
    tag: 'SIGNATURE',
    category: 'ROAST',
    title: 'ROAST DUCK FEAST',
    subtitle: 'Half duck · fried rice · 2 cocktails',
    rating: '4.9',
    reviews: '2.1K',
    oldPrice: 3450,
    price: 2750,
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'combo-wok-spritz',
    tag: 'DATE NIGHT',
    category: 'WOK',
    title: 'WOK & SPRITZ FOR TWO',
    subtitle: '2 wok mains · noodles · 2 spritz',
    rating: '4.8',
    reviews: '1.6K',
    oldPrice: 2690,
    price: 2190,
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'combo-sunset',
    tag: 'GROUP',
    category: 'SHARING',
    title: 'SUNSET TABLE FOR SIX',
    subtitle: 'Hotpot · 6 mains · cocktail pitcher',
    rating: '5.0',
    reviews: '940',
    oldPrice: 8900,
    price: 6990,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  },
];

export const DINING_STRIPS: DiningStrip[] = [
  {
    id: 'duck',
    label: 'ROAST DUCK',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Roast Duck',
    description: 'Air-dried 48 hours and lacquered over lychee wood.',
    image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dimsum',
    label: 'DIM SUM',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Dim Sum',
    description: 'Hand-pleated every morning and steamed to order in bamboo.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'wok',
    label: 'WOK STATION',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Wok Station',
    description: '400°C carbon-steel flame locking in smoky wok hei.',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'noodles',
    label: 'HAND-PULLED',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Hand-Pulled',
    description: 'Springy alkaline wheat noodles pulled fresh before service.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'oolong',
    label: 'OOLONG SERVICE',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Oolong Service',
    description: 'High-mountain Taiwanese & Wuyi rock teas brewed tableside.',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sichuan',
    label: 'SICHUAN PANTRY',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Sichuan Pantry',
    description: 'House-infused chilli oils, aged black vinegar and fermented bean pastes.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dumplingbar',
    label: 'DUMPLING BAR',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Dumpling Bar',
    description: 'Front-row counter seats watching every fold and sear.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bar',
    label: 'THE BAR',
    eyebrow: 'RAJ COCKTAIL',
    title: 'The Bar',
    description: 'Botanical infusions, smoked plums and coastal citrus until late.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tables',
    label: 'LONG TABLES',
    eyebrow: 'RAJ COCKTAIL',
    title: 'Long Tables',
    description: 'Lazy-Susan feasts built for loud evenings by the water.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
];

export const COCKTAILS: CocktailItem[] = [
  {
    id: 'lychee-spritz',
    num: '01',
    name: 'LYCHEE SPRITZ',
    notes: 'Chilled lychee, elderflower, dry prosecco, sea salt mist',
    price: 695,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'neon-sour',
    num: '02',
    name: 'NEON SOUR',
    notes: 'Hibiscus gin, yuzu juice, Sichuan peppercorn foam',
    price: 745,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'jasmine-negroni',
    num: '03',
    name: 'JASMINE NEGRONI',
    notes: 'Jasmine-infused gin, Campari, sweet vermouth, orange peel',
    price: 795,
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'oolong-fashioned',
    num: '04',
    name: 'OOLONG FASHIONED',
    notes: 'Toasted oolong bourbon, smoked plum bitters, demerara',
    price: 845,
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'yuzu-sunset',
    num: '05',
    name: 'YUZU SUNSET',
    notes: 'Agave blanco, Japanese yuzu, blood orange, chilli salt',
    price: 765,
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'sichuan-rita',
    num: '06',
    name: 'SICHUAN RITA',
    notes: 'Reposado tequila, tingling sansho rim, charred lime',
    price: 775,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'smoked-plum',
    num: '07',
    name: 'SMOKED PLUM',
    notes: 'Umeshu plum wine, Japanese whisky, soda, star anise',
    price: 825,
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'midnight-matcha',
    num: '08',
    name: 'MIDNIGHT MATCHA',
    notes: 'Uji matcha, spiced rum, coconut cream, toasted sesame',
    price: 755,
    image: 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=700&q=80',
  },
];

export const OFFER_SLIDES: OfferSlide[] = [
  {
    id: 'dimsum-brunch',
    scriptTop: 'Hand-folded',
    titleMain: 'DIM SUM',
    titleSub: 'BRUNCH FEAST',
    scriptBottom: 'Saturday & Sunday',
    discountLabel: 'UP TO',
    discountValue: 'SAVE 30% OFF',
    cta: 'ORDER NOW',
    image: '/images/dishes/dandan.jpg',
  },
  {
    id: 'sunset-happy-hour',
    scriptTop: 'Golden hour',
    titleMain: 'COCKTAIL',
    titleSub: 'SUNSET POUR',
    scriptBottom: 'Daily · 5 PM to 7:30 PM',
    discountLabel: '2 FOR 1',
    discountValue: 'SIGNATURES',
    cta: 'BOOK A TABLE',
    image: '/images/dishes/kungpao.jpg',
  },
  {
    id: 'roast-sunday',
    scriptTop: 'Beachfront',
    titleMain: 'ROAST DUCK',
    titleSub: 'SUPPER CLUB',
    scriptBottom: 'Every Friday Night',
    discountLabel: 'COMPLIMENTARY',
    discountValue: '2 SPRITZ',
    cta: 'RESERVE NOW',
    image: '/images/dishes/friedrice.jpg',
  },
];

export const BOOK_SPREADS: BookSpread[] = [
  {
    id: 'dim-sum',
    chip: 'DIM SUM',
    chapterNum: 'CHAPTER I',
    chapterTitle: 'DIM SUM',
    chineseChar: '点心',
    subtitle: 'Folded by hand every morning, steamed to order',
    leftImage: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80',
    leftHeadline: 'WELCOME TO RAJ COCKTAIL',
    leftBody:
      'Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.',
    items: [
      { name: 'Truffle Xiao Long Bao', desc: 'Soup dumplings, black truffle, ginger vinegar', price: 595, veg: false },
      { name: 'Crystal Prawn Har Gow', desc: 'Translucent wheat-starch skin, bamboo shoot', price: 545, veg: false },
      { name: 'Red Oil Wontons', desc: 'Pork & chive, Sichuan chilli oil, black vinegar', price: 475, veg: false },
      { name: 'Golden Pot Stickers', desc: 'Pan-crisped, lacy base, sesame soy dip', price: 445, veg: false },
      { name: 'Jade Spinach Dumplings', desc: 'Water chestnut, shiitake, glass noodle', price: 425, veg: true },
    ],
  },
  {
    id: 'from-the-wok',
    chip: 'FROM THE WOK',
    chapterNum: 'CHAPTER II',
    chapterTitle: 'FROM THE WOK',
    chineseChar: '镬炒',
    subtitle: '400°C carbon-steel flame, tossed in seconds',
    leftImage: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80',
    leftHeadline: 'FIERCE FIRE & CLEAN OIL',
    leftBody:
      'Our line cooks season each wok daily. Tiger prawns, baby pak choi and crispy garlic hit screaming-hot steel for that unmistakable coastal sear.',
    items: [
      { name: 'Kung Pao Prawns', desc: 'Tiger prawns, dried chillies, roasted cashews', price: 895, veg: false },
      { name: 'Wok Charred Pak Choi', desc: 'Blistered baby greens, golden garlic, chilli', price: 425, veg: true },
      { name: 'Crispy Chilli Lotus Stem', desc: 'Honey glaze, toasted sesame, spring onion', price: 465, veg: true },
      { name: 'Black Pepper Tenderloin', desc: 'Crushed Sarawak pepper, shallots, Shaoxing', price: 945, veg: false },
      { name: 'Mapo Silken Tofu', desc: 'Fermented broad bean, shiitake, Sichuan pepper', price: 515, veg: true },
    ],
  },
  {
    id: 'roast',
    chip: 'ROAST',
    chapterNum: 'CHAPTER III',
    chapterTitle: 'ROAST',
    chineseChar: '烧味',
    subtitle: 'Lacquered, air-dried and carved tableside',
    leftImage: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=900&q=80',
    leftHeadline: 'THE ROASTING WELL',
    leftBody:
      'Brushed with maltose, rice vinegar and five-spice, then hung to dry for two days before hitting our lychee-wood roaster.',
    items: [
      { name: 'Cantonese Roast Duck', desc: 'Half duck, plum sauce, steamed pancakes', price: 1295, veg: false },
      { name: 'Honey Glazed Char Siu', desc: 'Caramelized edges, pickled mustard greens', price: 845, veg: false },
      { name: 'Crispy Crackling Belly', desc: 'Five-spice crust, English mustard, hoisin', price: 895, veg: false },
      { name: 'Smoked Soy Half Chicken', desc: 'Ginger scallion oil, jasmine broth', price: 725, veg: false },
    ],
  },
  {
    id: 'noodles-rice',
    chip: 'NOODLES & RICE',
    chapterNum: 'CHAPTER IV',
    chapterTitle: 'NOODLES & RICE',
    chineseChar: '面饭',
    subtitle: 'Hand-pulled ribbons and smoky jasmine grains',
    leftImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
    leftHeadline: 'BOWLS FOR THE TABLE',
    leftBody:
      'Served hot in heavy speckled stoneware—made for passing around the lazy Susan between sips of yuzu and jasmine.',
    items: [
      { name: 'Dan Dan Noodles', desc: 'Chilli-sesame sauce, crispy mince, peanuts', price: 545, veg: false },
      { name: 'XO Prawn Fried Rice', desc: 'Smoky jasmine rice, egg, house XO', price: 675, veg: false },
      { name: 'Truffle Edamame Fried Rice', desc: 'Heirloom garlic, crispy shallots, nori', price: 565, veg: true },
      { name: 'Scallion Oil Lo Mein', desc: 'Charred scallion, dark soy, bean sprouts', price: 485, veg: true },
    ],
  },
  {
    id: 'bar-tea',
    chip: 'BAR & TEA',
    chapterNum: 'CHAPTER V',
    chapterTitle: 'BAR & TEA',
    chineseChar: '茶酒',
    subtitle: 'Botanical cocktails & single-origin oolongs',
    leftImage: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80',
    leftHeadline: 'POURED BY THE SEA',
    leftBody:
      'Every cocktail pairs coastal citrus with Chinese tea leaves, smoked plums and warming Sichuan spice.',
    items: [
      { name: 'Jasmine Negroni', desc: 'Jasmine gin, Campari, sweet vermouth', price: 795, veg: true },
      { name: 'Oolong Old Fashioned', desc: 'Toasted oolong bourbon, smoked plum bitters', price: 845, veg: true },
      { name: 'Lychee Elderflower Spritz', desc: 'Prosecco, fresh lychee, sea salt mist', price: 695, veg: true },
      { name: 'Alishan High Mountain Tea', desc: 'Gongfu pot service, honeyed orchid aroma', price: 345, veg: true },
    ],
  },
  {
    id: 'tasting',
    chip: 'TASTING',
    chapterNum: 'CHAPTER VI',
    chapterTitle: 'TASTING',
    chineseChar: '品鉴',
    subtitle: 'Seven-course coastal Chinese & cocktail pairing',
    leftImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    leftHeadline: "THE CHEF'S TABLE",
    leftBody:
      'Available nightly for tables of two or more. Includes four signature cocktails or gongfu tea pairings.',
    items: [
      { name: 'Coastal Tasting Menu', desc: '7 courses · Dim sum, wok, roast & mango sago', price: 2450, veg: false },
      { name: 'Vegetarian Tasting Menu', desc: '7 courses · Truffle dumplings, mapo & noodles', price: 2150, veg: true },
      { name: 'Cocktail Pairing Flight', desc: '4 curated half-pours matched to each course', price: 1650, veg: true },
    ],
  },
];

export const MOOD_NIGHTS: MoodNight[] = [
  {
    id: 'red-room',
    dayPill: 'THE LOUNGE',
    title: 'RED ROOM',
    when: 'EVERY THURSDAY · 8 PM',
    description: 'Low-lit vinyl sets, crimson negronis and late-night dim sum baskets.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80',
    tilt: '-2deg',
  },
  {
    id: 'sichuan-rita',
    dayPill: 'SIGNATURE',
    title: 'SICHUAN RITA',
    when: 'SIGNATURE NIGHT',
    description: 'Blood orange, chilli salt rim, a sprig of fire and coastal beats.',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=700&q=80',
    tilt: '1.5deg',
  },
  {
    id: 'late-night',
    dayPill: 'WEEKENDS',
    title: 'LATE NIGHT',
    when: 'FRI & SAT · UNTIL 1 AM',
    description: 'Beachfront terrace tables, wok-charred noodles and chilled spritzers.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80',
    tilt: '-1.5deg',
  },
  {
    id: 'neon-fridays',
    dayPill: 'FRIDAY',
    title: 'NEON FRIDAYS',
    when: 'EVERY FRIDAY · 9 PM',
    description: 'Resident DJs, hibiscus sours and glowing bar counter pours.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80',
    tilt: '2deg',
  },
  {
    id: 'sunset-sessions',
    dayPill: 'SUNSET',
    title: 'SUNSET SESSIONS',
    when: 'DAILY · 5:45 PM',
    description: 'Golden hour yuzu spritzers overlooking the tide.',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
    tilt: '-2deg',
  },
];

export const SEAT_ZONES: SeatZone[] = [
  {
    id: 'bar-counter',
    name: 'Bar Counter',
    capacity: '1–4 guests',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'terrace',
    name: 'Sea Terrace',
    capacity: '2–8 guests',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'lounge',
    name: 'Red Lounge',
    capacity: '2–6 guests',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'sunset-deck',
    name: 'Sunset Deck',
    capacity: '4–12 guests',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80',
  },
];
