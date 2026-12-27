export const business = {
  name: 'Pixie Phone',
  tagline:
    'Réparation téléphones, tablettes, consoles, ordinateurs & drones — Toutes marques',
  addressLine: '626 Chemin des Pinchinades, Le Clos Julio Bât C',
  city: '13170 Les Pennes-Mirabeau',
  areaHint: 'proche Plan de Campagne, Vitrolles, Aix-en-Provence, Marseille',
  phoneDisplay: '06 15 32 16 82',
  phoneTel: '+33615321682',
  email: 'pixiephone@free.fr',
  facebook: 'https://www.facebook.com/p/Pixie-Phone-100063554743019/',
  website: 'https://www.pixiephone.fr/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=626+Chemin+des+Pinchinades+Le+Clos+Julio+B%C3%A2t+C+13170+Les+Pennes-Mirabeau',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=626+Chemin+des+Pinchinades%2C+13170+Les+Pennes-Mirabeau&z=16&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pixie+Phone+Les+Pennes-Mirabeau',
  hours: [
    { days: 'Lundi – Samedi', time: '8h00 – 18h00' },
    { days: 'Dimanche', time: 'Fermé' },
  ],
  hoursShort: 'Lun–Sam 8h–18h',
  hoursAccess: 'Lun–Sam 8h00–18h00 · Dim fermé',
  payments: 'CB, Visa, Mastercard, PayPal',
  perks: [
    'Diagnostic et devis gratuit',
    'Prêt de téléphone',
    'Déplacement possible',
  ],
} as const;

export const googleRating = {
  score: '5,0',
  scoreValue: 5,
  reviewCount: 345,
  reviewCountLabel: '345 avis Google',
} as const;

export const smsQuote =
  'sms:+33615321682?&body=' +
  encodeURIComponent(
    'Bonjour Pixie Phone, je souhaite un devis pour la réparation de mon appareil. Modèle : ',
  );

export const smsParts =
  'sms:+33615321682?&body=' +
  encodeURIComponent(
    'Bonjour Pixie Phone, je souhaite connaître le prix d’une pièce détachée. Modèle de l’appareil : ',
  );

export function smsForRepair(model: string) {
  return (
    'sms:+33615321682?&body=' +
    encodeURIComponent(
      `Bonjour Pixie Phone, je souhaite un devis pour mon ${model}.`,
    )
  );
}

export const navLinks = [
  { href: '#tarifs', label: 'Estimer un tarif' },
  { href: '#appareils', label: 'Appareils réparés' },
  { href: '#pieces', label: 'Pièces détachées DIY' },
  { href: '#avis', label: 'Avis Google' },
  { href: '#contact', label: 'Accès & Horaires' },
] as const;

export const trustLine =
  '★ 5,0 (345 avis Google) · Label QualiRépar · Devis gratuit · Lun–Sam 8h–18h';

export type PriceRow = {
  label: string;
  detail?: string;
  price: string;
};

export type PriceTab = {
  id: string;
  label: string;
  note?: string;
  rows?: PriceRow[];
  paragraphs?: string[];
};

export const priceTabs: PriceTab[] = [
  {
    id: 'ecrans',
    label: 'Écrans iPhone',
    note: 'Pose comprise · Écran Grade AAA+ ou Qualité Originale Apple au choix.',
    rows: [
      { label: 'iPhone 6 / 7 / 8', price: '40 €' },
      { label: 'iPhone X / XS / XS Max', price: '50 €' },
      { label: 'iPhone XR / 11', price: '60 €' },
      { label: 'iPhone 11 Pro / Pro Max', price: 'à partir de 65 €' },
      { label: 'iPhone 12 / 12 Pro / 12 Pro Max', price: 'à partir de 65 €' },
      { label: 'iPhone 13 / 13 Pro / 13 Pro Max', price: 'à partir de 70 €' },
      { label: 'iPhone 14 / 14 Plus', price: 'à partir de 70 €' },
      { label: 'iPhone 14 Pro / 14 Pro Max', price: 'à partir de 100 €' },
      { label: 'iPhone 15 / 15 Plus', price: 'à partir de 90 €' },
      { label: 'iPhone 15 Pro / 15 Pro Max', price: 'à partir de 100 €' },
      { label: 'iPhone 16 / 17 & autres modèles', price: 'Sur devis gratuit' },
    ],
  },
  {
    id: 'vitre',
    label: 'Vitre arrière iPhone',
    note: 'Remplacement de la vitre arrière.',
    rows: [
      { label: 'iPhone X / XR / 11', price: '70 €' },
      { label: 'iPhone 12 / 13 / 14', price: '80 €' },
      { label: 'iPhone 13 Pro Max / 14 Pro Max', price: '120 €' },
    ],
  },
  {
    id: 'batterie',
    label: 'Batterie iPhone',
    note: 'Remplacement de batterie.',
    rows: [
      { label: 'iPhone Série 6 à 8', price: '25 €' },
      { label: 'iPhone Série X / XR / 11', price: '30 €' },
      { label: 'iPhone Séries 12 / 13 / 14', price: '35 €' },
      { label: 'Modèles plus récents', price: 'Sur devis gratuit' },
    ],
  },
  {
    id: 'autres',
    label: 'Autres marques',
    note: 'Toutes marques et autres appareils — tarif sur devis gratuit.',
    paragraphs: [
      'Samsung, Huawei, Oppo, Google Pixel, Xiaomi, etc. : écrans, batteries, connecteurs de charge, caméras, micro-soudure, Face ID, audio.',
      'Nous réparons aussi les iPad et tablettes, Nintendo Switch, Apple Watch, ordinateurs, et les drones.',
      'Le tarif dépend du modèle et de la panne. Appelez-nous ou envoyez un SMS : le diagnostic et le devis sont gratuits.',
    ],
  },
];

export type EstimateCategoryId = 'iphone' | 'android' | 'autres';

export const estimateCategories: {
  id: EstimateCategoryId;
  label: string;
  hint: string;
}[] = [
  { id: 'iphone', label: 'iPhone', hint: 'Modèles Apple' },
  { id: 'android', label: 'Android / Toutes marques', hint: 'Samsung, Xiaomi, Pixel…' },
  { id: 'autres', label: 'Tablettes, Consoles & Drones', hint: 'iPad, Switch, PC, drones' },
];

export type IphoneEstimate = {
  id: string;
  label: string;
  screen: string;
  battery: string;
  backGlass: string;
  backGlassNote?: string;
};

export const iphoneEstimateModels: IphoneEstimate[] = [
  {
    id: '6-8',
    label: 'iPhone 6 / 7 / 8',
    screen: '40 €',
    battery: '25 €',
    backGlass: 'Sur devis gratuit',
  },
  {
    id: 'x-xs',
    label: 'iPhone X / XS / XS Max',
    screen: '50 €',
    battery: '30 €',
    backGlass: '70 €',
    backGlassNote: 'Tarif iPhone X. XS / XS Max : devis gratuit.',
  },
  {
    id: 'xr-11',
    label: 'iPhone XR / 11',
    screen: '60 €',
    battery: '30 €',
    backGlass: '70 €',
  },
  {
    id: '11-pro',
    label: 'iPhone 11 Pro / Pro Max',
    screen: 'à partir de 65 €',
    battery: '30 €',
    backGlass: 'Sur devis gratuit',
  },
  {
    id: '12',
    label: 'iPhone 12 / Pro / Pro Max',
    screen: 'à partir de 65 €',
    battery: '35 €',
    backGlass: '80 €',
  },
  {
    id: '13',
    label: 'iPhone 13 / Pro / Pro Max',
    screen: 'à partir de 70 €',
    battery: '35 €',
    backGlass: 'à partir de 80 €',
    backGlassNote: '13 / 13 Pro : 80 € · 13 Pro Max : 120 €',
  },
  {
    id: '14',
    label: 'iPhone 14 / 14 Plus',
    screen: 'à partir de 70 €',
    battery: '35 €',
    backGlass: '80 €',
  },
  {
    id: '14-pro',
    label: 'iPhone 14 Pro / Pro Max',
    screen: 'à partir de 100 €',
    battery: '35 €',
    backGlass: '120 €',
    backGlassNote: 'Tarif 14 Pro Max. 14 Pro : devis gratuit.',
  },
  {
    id: '15',
    label: 'iPhone 15 / 15 Plus',
    screen: 'à partir de 90 €',
    battery: 'Sur devis gratuit',
    backGlass: 'Sur devis gratuit',
  },
  {
    id: '15-pro',
    label: 'iPhone 15 Pro / Pro Max',
    screen: 'à partir de 100 €',
    battery: 'Sur devis gratuit',
    backGlass: 'Sur devis gratuit',
  },
  {
    id: '16-17',
    label: 'iPhone 16 / 17 & autres',
    screen: 'Sur devis gratuit',
    battery: 'Sur devis gratuit',
    backGlass: 'Sur devis gratuit',
  },
];

export const deviceAnchors = [
  {
    id: 'smartphones',
    label: 'Smartphones',
    subtitle: 'iPhone, Samsung, Xiaomi et toutes marques',
    category: 'iphone' as EstimateCategoryId,
    icon: 'phone',
  },
  {
    id: 'tablettes',
    label: 'Tablettes',
    subtitle: 'iPad et tablettes Android',
    category: 'autres' as EstimateCategoryId,
    icon: 'tablet',
  },
  {
    id: 'ordinateurs',
    label: 'Ordinateurs',
    subtitle: 'PC portables et MacBook',
    category: 'autres' as EstimateCategoryId,
    icon: 'laptop',
  },
  {
    id: 'consoles',
    label: 'Consoles',
    subtitle: 'Nintendo Switch et consoles',
    category: 'autres' as EstimateCategoryId,
    icon: 'console',
  },
  {
    id: 'drones',
    label: 'Drones',
    subtitle: 'Diagnostic et réparation à l’atelier',
    category: 'autres' as EstimateCategoryId,
    icon: 'drone',
  },
] as const;

export const qualiReparItems = [
  'Casse écran',
  'Batterie',
  'Connecteur de charge',
  'Caméras',
  'Bouton volume',
  'Bouton power',
  'Micro-soudure',
  'Casse lentille',
  'Bouton home',
  'Wifi',
  'Bluetooth',
  'Problème de son',
  'Vibreur',
  'Haut-parleur',
  'Face ID',
] as const;

export const diyBrands = [
  'Apple iPhone',
  'Samsung',
  'Xiaomi',
  'Huawei',
  'Google Pixel',
  'Autre',
] as const;

export const diyParts = [
  'Écran',
  'Batterie',
  'Vitre arrière',
  'Caméra',
  'Connecteur de charge',
  'Autre',
] as const;

export const diyQualities = [
  'Grade AAA+',
  'Qualité Originale',
  'Conseil de l’atelier',
] as const;

export const diyTiles = [
  {
    id: 'screens',
    title: 'Écrans testés',
    text: 'Grade AAA+ ou qualité originale, selon le modèle.',
    icon: 'screen',
  },
  {
    id: 'batteries',
    title: 'Batteries neuves',
    text: 'Pièces neuves pour retrouver une autonomie fiable.',
    icon: 'battery',
  },
  {
    id: 'cameras',
    title: 'Caméras & connecteurs',
    text: 'Modules photo, charge et petites pièces d’atelier.',
    icon: 'camera',
  },
  {
    id: 'pickup',
    title: 'Retrait rapide à l’atelier — Tarifs fournisseurs',
    text: 'Disponibilité confirmée par SMS ou téléphone.',
    icon: 'shop',
  },
] as const;

export const faqs = [
  {
    question: 'Que signifie le label QualiRépar ?',
    answer:
      'Pixie Phone est réparateur labellisé QualiRépar, partenaire Ecosystem et EcoLogic. Cette certification officielle atteste d’un atelier certifié, de pièces testées et d’une réparation durable et éco-responsable.',
  },
  {
    question: 'Combien de temps dure une réparation ?',
    answer:
      'La plupart des remplacements d’écran ou de batterie se font rapidement, souvent dans la journée selon le modèle et les pièces disponibles. Appelez-nous pour connaître le délai exact pour votre appareil.',
  },
  {
    question: 'Le diagnostic est-il vraiment gratuit ?',
    answer:
      'Oui. Le diagnostic et le devis sont gratuits. Vous savez le prix avant de lancer la réparation, sans engagement.',
  },
  {
    question: 'Proposez-vous un téléphone de prêt ?',
    answer:
      'Oui, un prêt de téléphone est possible pendant la réparation, selon disponibilité. Demandez-le simplement au moment du dépôt ou par téléphone.',
  },
] as const;

export type Review = {
  author: string;
  quote: string;
  source: string;
};

// Ajoutez ici 2 ou 3 avis Google Maps supplémentaires, sans inventer de citation.
export const reviews: Review[] = [
  {
    author: 'Angéline S.',
    quote:
      'Super service chez Pixie Phone ! Mon téléphone a été réparé rapidement et fonctionne comme neuf. Le réparateur est professionnel, à l’écoute et les prix sont très raisonnables. Je recommande vivement !',
    source: 'Avis client',
  },
];
