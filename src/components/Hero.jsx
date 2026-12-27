import { business, trustLine } from '../data/pixiephone.ts';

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
          <p className="trust-strip-line">{trustLine}</p>
          <div className="hero-actions">
            <a className="btn btn-red" href={`tel:${business.phoneTel}`}>
              Appeler le {business.phoneDisplay}
            </a>
            <a className="text-link" href="#tarifs">
              Voir les tarifs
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
