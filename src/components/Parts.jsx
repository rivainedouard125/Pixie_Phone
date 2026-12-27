import { business, smsParts } from '../data/pixiephone.ts';

export default function Parts() {
  return (
    <section className="section" id="pieces">
      <div className="wrap parts card section-card">
        <div className="parts-layout">
          <div>
            <h2>Pièces détachées sur commande</h2>
            <p className="section-intro">Vous réparez vous-même ?</p>
            <p>
              Vous souhaitez réparer votre appareil vous-même ? Profitez de nos
              tarifs fournisseurs sur les écrans, batteries, caméras et
              composants. Envoyez-nous simplement le modèle de votre appareil par
              SMS ou appelez-nous pour connaître le prix et la disponibilité.
            </p>
            <div className="stack-actions parts-actions">
              <a className="btn btn-red" href={smsParts}>
                Envoyer un SMS
              </a>
              <a className="btn btn-outline" href={`tel:${business.phoneTel}`}>
                Appeler le {business.phoneDisplay}
              </a>
            </div>
          </div>
          <img
            className="mascot-accent"
            src="/images/mascotte.png"
            alt=""
            width="160"
            height="176"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
