import { business, smsQuote } from '../data/pixiephone.ts';

export default function MobileBar() {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Actions rapides">
      <a className="btn btn-red" href={`tel:${business.phoneTel}`}>
        Appeler
      </a>
      <a className="btn btn-outline" href={smsQuote}>
        SMS / Devis
      </a>
    </div>
  );
}
