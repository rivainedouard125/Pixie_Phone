import { useState } from 'react';
import { priceTabs } from '../data/pixiephone.ts';

export default function Prices() {
  const [active, setActive] = useState(priceTabs[0].id);

  return (
    <section className="section" id="tarifs">
      <div className="wrap section-card">
        <h2>Tarifs clairs</h2>
        <p className="section-intro">
          Les prix ci-dessous viennent de notre fiche atelier. Pour les autres
          modèles, le diagnostic et le devis restent gratuits.
        </p>
        <p className="price-bonus">
          <strong>Label QualiRépar</strong>
          <span>Atelier certifié, pièces testées, réparation durable et éco-responsable.</span>
        </p>
        <div className="tabs" role="tablist" aria-label="Catégories de tarifs">
          {priceTabs.map((tab) => (
            <button
              key={tab.id}
              className="tab"
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {priceTabs.map((tab) => (
          <div
            key={tab.id}
            className="price-panel"
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={active !== tab.id}
          >
            {tab.note ? <p className="price-note">{tab.note}</p> : null}
            {tab.rows ? (
              <div className="price-list">
                {tab.rows.map((row) => (
                  <div className="price-row" key={row.label}>
                    <span>{row.label}</span>
                    <strong>{row.price}</strong>
                  </div>
                ))}
              </div>
            ) : null}
            {tab.paragraphs ? (
              <div className="price-copy">
                {tab.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
