import { business } from '../data/pixiephone.ts';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <img
          src="/images/logo-pixie-phone.png"
          alt="Pixie Phone"
          width="160"
          height="30"
        />
        <p>
          {business.addressLine}, {business.city}
          <br />
          {business.phoneDisplay} · {business.email}
        </p>
        <details className="legal-box" id="mentions">
          <summary>Mentions légales</summary>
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
          <p>© {new Date().getFullYear()} Pixie Phone. Tous droits réservés.</p>
        </details>
      </div>
    </footer>
  );
}
