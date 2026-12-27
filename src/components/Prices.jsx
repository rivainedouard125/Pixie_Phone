import { useState } from 'react';
import { priceTabs } from '../data/pixiephone.ts';

export default function Prices() {
  const [active, setActive] = useState(priceTabs[0].id);

  return (
    <section className="section section-white" id="tarifs">
      <div className="wrap">
        <h2>Tarifs clairs</h2>
        <p className="section-intro">
          Les prix ci-dessous viennent de notre fiche atelier. Pour les autres
          modèles, le diagnostic et le devis restent gratuits.
        </p>
        <p className="price-bonus">
          <strong>QualiRépar -25 €</strong>
          <span>Déduits directement de la facture sur les réparations éligibles, sans paperasse.</span>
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
            {tab.rows
              ? tab.rows.map((row) => (
                  <div className="price-row" key={row.label}>
                    <span className="price-model">
                      <span>{row.label}</span>
                      {row.detail ? <small>{row.detail}</small> : null}
                    </span>
                    <strong className="price-value">{row.price}</strong>
                  </div>
                ))
              : null}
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
