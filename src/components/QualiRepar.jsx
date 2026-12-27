import { qualiReparItems } from '../data/pixiephone.ts';

export default function QualiRepar() {
  return (
    <section className="section" id="qualirepar">
      <div className="wrap">
        <div className="bonus-card section-card">
          <div className="bonus-layout">
            <div>
              <p className="kicker">Label QualiRépar</p>
              <h2>Réparateur labellisé QualiRépar</h2>
              <p>
                Pixie Phone est <strong>réparateur labellisé QualiRépar</strong>,
                partenaire Ecosystem et EcoLogic. Cette certification officielle
                atteste d’un atelier certifié, de pièces testées et d’une
                réparation durable et éco-responsable.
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
