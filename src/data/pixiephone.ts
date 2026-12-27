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
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pixie+Phone+Les+Pennes-Mirabeau',
  hours: [
    { days: 'Lundi – Samedi', time: '8h00 – 18h00' },
    { days: 'Dimanche', time: 'Fermé' },
  ],
  hoursShort: 'Lun–Sam 8h–18h',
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

export const navLinks = [
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#bonus', label: 'Bonus -25 €' },
  { href: '#pieces', label: 'Pièces détachées' },
  { href: '#contact', label: 'Horaires & Contact' },
] as const;

export const trustPills = [
  { icon: 'star', label: '5,0 / 5 · 345 avis Google' },
  { icon: 'badge', label: 'Label QualiRépar (-25 €)' },
  { icon: 'clock', label: 'Lun–Sam 8h–18h' },
  { icon: 'check', label: 'Devis gratuit' },
] as const;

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
    note: 'Grade AAA+ ou Qualité Originale Apple au choix — pose comprise.',
    rows: [
      { label: 'iPhone 6 / 7 / 8', detail: 'Pose comprise', price: '40 €' },
      { label: 'iPhone X / XS / XS Max', detail: 'Pose comprise', price: '50 €' },
      { label: 'iPhone XR / 11', detail: 'Pose comprise', price: '60 €' },
      { label: 'iPhone 11 Pro / Pro Max', detail: 'Pose comprise', price: 'à partir de 65 €' },
      { label: 'iPhone 12 / 12 Pro / 12 Pro Max', detail: 'Pose comprise', price: 'à partir de 65 €' },
      { label: 'iPhone 13 / 13 Pro / 13 Pro Max', detail: 'Pose comprise', price: 'à partir de 70 €' },
      { label: 'iPhone 14 / 14 Plus', detail: 'Pose comprise', price: 'à partir de 70 €' },
      { label: 'iPhone 14 Pro / 14 Pro Max', detail: 'Pose comprise', price: 'à partir de 100 €' },
      { label: 'iPhone 15 / 15 Plus', detail: 'Pose comprise', price: 'à partir de 90 €' },
      { label: 'iPhone 15 Pro / 15 Pro Max', detail: 'Pose comprise', price: 'à partir de 100 €' },
      { label: 'iPhone 16 / 17 & autres modèles', detail: 'Diagnostic gratuit', price: 'Sur devis gratuit' },
    ],
  },
  {
    id: 'vitre',
    label: 'Vitre arrière iPhone',
    note: 'Remplacement de la vitre arrière.',
    rows: [
      { label: 'iPhone X / XR / 11', detail: 'Vitre arrière', price: '70 €' },
      { label: 'iPhone 12 / 13 / 14', detail: 'Vitre arrière', price: '80 €' },
      { label: 'iPhone 13 Pro Max / 14 Pro Max', detail: 'Vitre arrière', price: '120 €' },
    ],
  },
  {
    id: 'batterie',
    label: 'Batterie iPhone',
    note: 'Remplacement de batterie.',
    rows: [
      { label: 'iPhone Série 6 à 8', detail: 'Batterie', price: '25 €' },
      { label: 'iPhone Série X / XR / 11', detail: 'Batterie', price: '30 €' },
      { label: 'iPhone Séries 12 / 13 / 14', detail: 'Batterie', price: '35 €' },
      { label: 'Modèles plus récents', detail: 'Diagnostic gratuit', price: 'Sur devis gratuit' },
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

export const faqs = [
  {
    question: 'Comment fonctionne le Bonus Réparation de -25 € ?',
    answer:
      'Pixie Phone est réparateur labellisé QualiRépar. Sur les réparations éligibles (écran, batterie, connecteur de charge, caméra, boutons, micro-soudure, son, Face ID, WiFi/Bluetooth…), 25 € sont déduits directement de votre facture. Vous n’avez aucune paperasse à faire de votre côté.',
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
