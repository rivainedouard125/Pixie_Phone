import { business, googleRating } from '../data/pixiephone.ts';
import { PillIcon } from './Icons.jsx';

const trustItems = [
  {
    id: 'rating',
    icon: 'star',
    label: `${googleRating.score} (${googleRating.reviewCount} avis Google)`,
  },
  {
    id: 'label',
    icon: 'badge',
    label: 'Label QualiRépar',
  },
  {
    id: 'quote',
    icon: 'check',
    label: 'Devis gratuit',
  },
  {
    id: 'hours',
    icon: 'clock',
    label: business.hoursShort,
  },
];

function TrustStar() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#F5B400"
        d="M12 2.6l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.5 6.6 19.4l1-6.1L3.2 9l6.1-.9L12 2.6z"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="haut">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Réparation aux Pennes-Mirabeau</p>
          <h1>Votre téléphone cassé ? On le répare rapidement aux Pennes-Mirabeau.</h1>
          <p className="lead">
            {business.tagline}. Un artisan local, un prix clair, et un moyen simple
            d’appeler ou de passer à l’atelier.
          </p>
          <ul className="trust-strip">
            {trustItems.map((item) => (
              <li key={item.id}>
                {item.icon === 'star' ? <TrustStar /> : <PillIcon name={item.icon} />}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="btn btn-red" href={`tel:${business.phoneTel}`}>
              Appeler le {business.phoneDisplay}
            </a>
            <a className="text-link" href="#tarifs">
              Estimer un tarif
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <img
            src="/images/atelier-mascotte.webp"
            srcSet="/images/atelier-mascotte-640.webp 640w, /images/atelier-mascotte.webp 960w"
            sizes="(max-width: 799px) 92vw, 460px"
            alt="La mascotte Pixie Phone dans l’atelier de réparation"
            width="960"
            height="960"
          />
        </figure>
      </div>
    </section>
  );
}
