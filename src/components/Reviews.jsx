import { business, googleRating, reviews } from '../data/pixiephone.ts';
import { GoogleG, PerkIcon, Stars } from './Icons.jsx';

const perks = [
  { icon: 'diag', label: 'Diagnostic & devis gratuit' },
  { icon: 'phone', label: 'Prêt de téléphone' },
  { icon: 'home', label: 'Déplacement possible' },
  { icon: 'card', label: 'CB · Visa · Mastercard · PayPal' },
];

export default function Reviews() {
  const featured = reviews[0];

  return (
    <section className="section section-white" id="avis">
      <div className="wrap">
        <h2>Avis Google</h2>
        <p className="section-intro">
          La confiance des habitants des Pennes-Mirabeau et du Pays d’Aix.
        </p>

        <div className="reviews-band">
          <div className="reviews-score">
            <div className="reviews-score-top">
              <GoogleG size={32} />
              <p className="google-score">{googleRating.score}</p>
            </div>
            <Stars />
            <p className="google-count">{googleRating.reviewCount} avis sur Google</p>
            <p className="reviews-trust-line">
              La confiance des habitants des Pennes-Mirabeau et du Pays d’Aix.
            </p>
            <a
              className="btn btn-red"
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Lire les {googleRating.reviewCount} avis sur Google Maps
            </a>
          </div>

          {featured ? (
            <blockquote className="review-card">
              <Stars />
              <p>“{featured.quote}”</p>
              <footer>
                {featured.author}
                <span>{featured.source}</span>
              </footer>
            </blockquote>
          ) : null}
        </div>

        {reviews.slice(1).map((review) => (
          <blockquote className="review-card review-card-extra" key={review.author}>
            <Stars />
            <p>“{review.quote}”</p>
            <footer>
              {review.author}
              <span>{review.source}</span>
            </footer>
          </blockquote>
        ))}

        <ul className="perk-strip">
          {perks.map((perk) => (
            <li key={perk.label}>
              <PerkIcon name={perk.icon} />
              <span>{perk.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
