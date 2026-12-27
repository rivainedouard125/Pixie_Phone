import { business, googleRating, reviews } from '../data/pixiephone.ts';
import { GoogleG, Stars } from './Icons.jsx';

export default function Reviews() {
  return (
    <section className="section section-white" id="avis">
      <div className="wrap">
        <h2>Avis Google</h2>
        <p className="section-intro">
          Les clients notent Pixie Phone {googleRating.score} / 5 sur Google.
        </p>

        <div className="google-summary">
          <GoogleG size={36} />
          <div>
            <p className="google-score">
              {googleRating.score} / 5
            </p>
            <Stars />
            <p className="google-count">{googleRating.reviewCount} avis sur Google</p>
          </div>
        </div>

        <div className="reviews-layout">
          {reviews.map((review) => (
            <blockquote className="review-card" key={review.author}>
              <Stars />
              <p>“{review.quote}”</p>
              <footer>
                {review.author}
                <span>{review.source}</span>
              </footer>
            </blockquote>
          ))}

          <aside className="trust-card">
            <h3>Ce que les clients retiennent</h3>
            <ul>
              <li>Note Google {googleRating.score} / 5</li>
              <li>Réparations rapides</li>
              <li>Devis gratuit</li>
            </ul>
            <a
              className="btn btn-outline"
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Voir tous les avis sur Google Maps
            </a>
          </aside>
        </div>

        <div className="trust-strip">
          <div>Diagnostic & devis gratuit</div>
          <div>Prêt de téléphone</div>
          <div>Déplacement possible</div>
          <div>{business.payments}</div>
        </div>
      </div>
    </section>
  );
}
