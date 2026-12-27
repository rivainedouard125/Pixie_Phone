import { qualiReparItems } from '../data/pixiephone.ts';

export default function QualiRepar() {
  return (
    <section className="section section-accent bonus" id="bonus">
      <div className="wrap">
        <div className="bonus-card">
          <div className="bonus-layout">
            <div>
              <p className="kicker">Label QualiRépar</p>
              <h2>Bonus Réparation : -25 € sur votre facture</h2>
              <p className="bonus-amount">-25 €</p>
              <p>
                Pixie Phone est <strong>réparateur labellisé QualiRépar</strong>,
                partenaire Ecosystem et EcoLogic. Sur les réparations éligibles,
                25 € sont déduits directement de votre facture. Vous n’avez aucune
                paperasse à faire de votre côté.
              </p>
              <ul className="chip-list">
                {qualiReparItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <img
              className="mascot-accent"
              src="/images/mascotte.png"
              alt="Mascotte Pixie Phone"
              width="160"
              height="176"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
