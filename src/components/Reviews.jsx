import { business, facebookReview } from '../data/pixiephone.ts';

export default function Reviews() {
  return (
    <section className="section" id="avis">
      <div className="wrap">
        <h2>Avis clients & nos engagements</h2>
        <div className="reviews-layout">
          <div className="reviews">
            <p className="review-score">250+ avis 5 étoiles sur Google</p>
            <p className="section-intro">
              Des clients du quartier, de Plan de Campagne, Vitrolles,
              Aix-en-Provence et Marseille nous confient leur téléphone.
            </p>
            <blockquote className="quote">
              <p>“{facebookReview.quote}”</p>
              <footer>— {facebookReview.author}</footer>
            </blockquote>
          </div>
          <div className="trust-strip">
            <div>Diagnostic & devis gratuit</div>
            <div>Prêt de téléphone</div>
            <div>Déplacement possible</div>
            <div>{business.payments}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
