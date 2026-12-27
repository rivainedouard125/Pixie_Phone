export const SITE_URL = 'https://www.pixiephone.fr/';

export const business = {
  name: 'Pixie Phone',
  tagline:
    'Réparation téléphones, tablettes, consoles, ordinateurs & drones — Toutes marques',
  phoneDisplay: '06 15 32 16 82',
  phoneTel: '+33615321682',
  email: 'pixiephone@free.fr',
  facebook: 'https://www.facebook.com/p/Pixie-Phone-100063554743019/',
  addressLine: '626 Chemin des Pinchinades, Le Clos Julio Bât C',
  postalCode: '13170',
  city: 'Les Pennes-Mirabeau',
  region: 'Bouches-du-Rhône',
  country: 'FR',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=626+Chemin+des+Pinchinades%2C+Le+Clos+Julio+B%C3%A2t+C%2C+13170+Les+Pennes-Mirabeau',
  hoursWeek: '9h00 – 20h00',
  hoursWeekend: '9h00 – 17h00',
  payments: ['CB', 'Visa', 'Mastercard', 'PayPal'],
  reviewLabel: '250+ avis 5★ sur Google',
} as const;

export const telHref = `tel:${business.phoneTel}`;
export const smsHref = `sms:${business.phoneTel}`;
export const smsDevisHref = `sms:${business.phoneTel}?&body=${encodeURIComponent(
  'Bonjour Pixie Phone, je souhaite un devis pour la réparation de mon appareil. Modèle :  / Panne : ',
)}`;
export const smsDiyHref = `sms:${business.phoneTel}?&body=${encodeURIComponent(
  'Bonjour Pixie Phone, je cherche une pièce détachée. Modèle :  / Pièce : ',
)}`;

export const navLinks = [
  { href: '#tarifs', label: 'Tarifs', shortLabel: 'Tarifs' },
  { href: '#qualirepar', label: 'QualiRépar', shortLabel: 'QualiRépar' },
  { href: '#pieces-diy', label: 'Pièces DIY', shortLabel: 'Pièces DIY' },
  { href: '#acces', label: 'Horaires & Accès', shortLabel: 'Accès' },
] as const;

export const trustBadges = [
  '250+ avis 5★ sur Google',
  'Label QualiRépar (-25 €)',
  'Ouvert 7j/7',
  'Devis gratuit',
] as const;

export const perks = [
  {
    title: 'Diagnostic & devis gratuit',
    text: 'On identifie la panne et on vous annonce le prix avant toute intervention.',
  },
  {
    title: 'Prêt de téléphone',
    text: 'Un appareil de prêt peut être proposé pour rester joignable pendant la réparation.',
  },
  {
    title: 'Déplacement possible',
    text: 'Selon la panne et le secteur, un déplacement peut être organisé. Appelez pour confirmer.',
  },
  {
    title: 'Paiement CB / Visa / Mastercard / PayPal',
    text: 'Réglez en boutique par carte bancaire, Visa, Mastercard ou PayPal.',
  },
] as const;

export const qualireparItems = [
  'Écran cassé',
  'Batterie',
  'Connecteur de charge',
  'Caméras',
  'Boutons',
  'Micro-soudure',
  'Haut-parleur',
  'Face ID',
  'WiFi / Bluetooth',
  'Vitre arrière',
  'Micro',
  'Vibreur',
] as const;

export type PriceRow = {
  label: string;
  price: string;
};

export type PriceTab = {
  id: string;
  label: string;
  note?: string;
  rows: PriceRow[];
};

export const priceTabs: PriceTab[] = [
  {
    id: 'ecrans',
    label: 'Écrans iPhone',
    note: 'Au choix Grade AAA+ ou Qualité Originale Apple — pose comprise.',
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
    label: 'Vitre arrière',
    note: 'Remplacement de la vitre arrière iPhone.',
    rows: [
      { label: 'iPhone X / XR / 11', price: '70 €' },
      { label: 'iPhone 12 / 13 / 14', price: '80 €' },
      { label: 'iPhone 13 Pro Max / 14 Pro Max', price: '120 €' },
    ],
  },
  {
    id: 'batterie',
    label: 'Batterie iPhone',
    note: 'Remplacement de batterie, pose comprise.',
    rows: [
      { label: 'iPhone Série 6 à 8', price: '25 €' },
      { label: 'iPhone Série X / XR / 11', price: '30 €' },
      { label: 'iPhone Séries 12 / 13 / 14', price: '35 €' },
      { label: 'Modèles plus récents', price: 'Sur devis gratuit' },
    ],
  },
  {
    id: 'marques',
    label: 'Toutes marques',
    note: 'Samsung, Huawei, Oppo, Google Pixel, Xiaomi, etc.',
    rows: [
      { label: 'Écrans, batteries, connecteurs de charge', price: 'Sur devis gratuit' },
      { label: 'Caméras, micro-soudure, Face ID, audio', price: 'Sur devis gratuit' },
      { label: 'Tablettes (iPad), Nintendo Switch, Apple Watch', price: 'Sur devis gratuit' },
      { label: 'Ordinateurs', price: 'Sur devis gratuit' },
      { label: 'Réparation de drones', price: 'Sur devis gratuit' },
    ],
  },
];

export const testimonial = {
  quote:
    'Super service chez Pixie Phone ! Mon téléphone a été réparé rapidement et fonctionne comme neuf. Le réparateur est professionnel, à l\'écoute et les prix sont très raisonnables.',
  source: 'Avis client publié sur Facebook',
};

export const faqs = [
  {
    q: 'Combien coûte un remplacement d\'écran iPhone aux Pennes-Mirabeau ?',
    a: 'Chez Pixie Phone, un écran iPhone 6 / 7 / 8 est à 40 €, pose comprise, au choix Grade AAA+ ou Qualité Originale Apple. Les tarifs montent selon le modèle, par exemple 60 € pour un iPhone XR / 11, et les iPhone 16 / 17 sont sur devis gratuit.',
  },
  {
    q: 'Le Bonus Réparation QualiRépar de 25 € est-il déduit tout de suite ?',
    a: 'Oui. Pixie Phone est Réparateur Labellisé QualiRépar, partenaire Ecosystem et EcoLogic. Sur les réparations éligibles, 25 € sont déduits directement de la facture, sans démarche administrative pour le client.',
  },
  {
    q: 'Réparez-vous Samsung, iPad, consoles, ordinateurs et drones ?',
    a: 'Oui. Pixie Phone répare les téléphones toutes marques (Samsung, Huawei, Oppo, Google Pixel, Xiaomi, etc.), ainsi que les tablettes, Nintendo Switch, Apple Watch, ordinateurs et drones.',
  },
  {
    q: 'Quels sont les horaires de Pixie Phone ?',
    a: 'L\'atelier est ouvert 7j/7 : lundi–vendredi de 9h00 à 20h00, samedi–dimanche de 9h00 à 17h00. Adresse : 626 Chemin des Pinchinades, Le Clos Julio Bât C, 13170 Les Pennes-Mirabeau.',
  },
  {
    q: 'Puis-je commander une pièce détachée si je répare moi-même ?',
    a: 'Oui. Envoyez le modèle et la pièce recherchée par SMS ou téléphone au 06 15 32 16 82 pour obtenir un tarif fournisseur. Il n\'y a pas de boutique en ligne : la commande se fait directement avec l\'atelier.',
  },
];
