import { useEffect, useState } from 'react';
import { business, googleRating, navLinks } from '../data/pixiephone.ts';

export default function Footer() {
  const [legalOpen, setLegalOpen] = useState(false);

  useEffect(() => {
    if (!legalOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setLegalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalOpen]);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-col">
          <a className="logo-link" href="#haut" aria-label="Pixie Phone, retour en haut">
            <img
              src="/images/logo-pixie-phone.png"
              alt="PIXIE PHONE"
              width="168"
              height="31"
            />
          </a>
          <p className="footer-tagline">
            Atelier de réparation local aux Pennes-Mirabeau, toutes marques.
          </p>
          <p className="rating-pill">
            ★ {googleRating.score} / 5 · {googleRating.reviewCount} avis Google
          </p>
          <p className="footer-label">Label QualiRépar</p>
        </div>

        <div className="footer-col">
          <h2>Navigation</h2>
          <nav aria-label="Navigation de pied de page">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-col">
          <h2>Contact</h2>
          <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <p>
            626 Chemin des Pinchinades, Les Pennes-Mirabeau
          </p>
          <a href={business.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>© 2026 Pixie Phone</p>
        <button className="text-link legal-open" type="button" onClick={() => setLegalOpen(true)}>
          Mentions légales
        </button>
      </div>

      {legalOpen ? (
        <div className="legal-modal" role="presentation" onClick={() => setLegalOpen(false)}>
          <div
            className="legal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mentions-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="legal-dialog-head">
              <h2 id="mentions-title">Mentions légales</h2>
              <button
                className="legal-close"
                type="button"
                aria-label="Fermer les mentions légales"
                onClick={() => setLegalOpen(false)}
              >
                Fermer
              </button>
            </div>
            <p>
              Éditeur : Pixie Phone, {business.addressLine}, {business.city}.
              Téléphone : {business.phoneDisplay}. E-mail : {business.email}.
            </p>
            <p>
              Directeur de la publication : Pixie Phone. Hébergement : Vercel Inc.,
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
            </p>
            <p>
              TVA non applicable, art. 293 B du CGI. Les prix affichés sont
              indicatifs et confirmés par un devis gratuit avant réparation.
            </p>
            <p>© 2026 Pixie Phone. Tous droits réservés.</p>
          </div>
        </div>
      ) : null}
    </footer>
  );
}
