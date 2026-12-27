import { useEffect, useState } from 'react';
import {
  business,
  estimateCategories,
  iphoneEstimateModels,
  priceTabs,
  smsForRepair,
  smsQuote,
} from '../data/pixiephone.ts';
import { ESTIMATE_EVENT } from '../estimateEvents.js';

export default function Prices() {
  const [category, setCategory] = useState('iphone');
  const [modelId, setModelId] = useState('');

  useEffect(() => {
    const onEstimate = (event) => {
      const next = event.detail?.category;
      if (next === 'iphone' || next === 'android' || next === 'autres') {
        setCategory(next);
        setModelId('');
      }
    };
    window.addEventListener(ESTIMATE_EVENT, onEstimate);
    return () => window.removeEventListener(ESTIMATE_EVENT, onEstimate);
  }, []);

  const selectedModel = iphoneEstimateModels.find((item) => item.id === modelId);

  return (
    <section className="section" id="tarifs">
      <div className="wrap section-card">
        <h2>Estimez votre réparation</h2>
        <p className="section-intro">
          Deux clics suffisent : choisissez l’appareil, puis le modèle. Les tarifs
          iPhone viennent de notre fiche atelier, pose comprise pour les écrans.
        </p>

        <div className="estimate-steps">
          <div className="estimate-step">
            <p className="estimate-label">
              <span>1</span> Choisissez la catégorie
            </p>
            <div className="estimate-cats" role="group" aria-label="Catégorie d’appareil">
              {estimateCategories.map((item) => (
                <button
                  key={item.id}
                  className={`estimate-cat ${category === item.id ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={category === item.id}
                  onClick={() => {
                    setCategory(item.id);
                    setModelId('');
                  }}
                >
                  <strong>{item.label}</strong>
                  <span>{item.hint}</span>
                </button>
              ))}
            </div>
          </div>

          {category === 'iphone' ? (
            <div className="estimate-step">
              <p className="estimate-label">
                <span>2</span> Choisissez votre modèle
              </p>
              <div className="model-pills" role="group" aria-label="Modèle d’iPhone">
                {iphoneEstimateModels.map((item) => (
                  <button
                    key={item.id}
                    className={`model-pill ${modelId === item.id ? 'is-active' : ''}`}
                    type="button"
                    aria-pressed={modelId === item.id}
                    onClick={() => setModelId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="estimate-quote">
              <p>
                {category === 'android'
                  ? 'Samsung, Huawei, Oppo, Google Pixel, Xiaomi et les autres marques : le tarif dépend du modèle et de la panne.'
                  : 'Tablettes, consoles, ordinateurs et drones : le diagnostic et le devis sont gratuits.'}
              </p>
              <div className="stack-actions">
                <a className="btn btn-red" href={smsQuote}>
                  Envoyer un SMS pour un devis
                </a>
                <a className="btn btn-outline" href={`tel:${business.phoneTel}`}>
                  Appeler
                </a>
              </div>
            </div>
          )}
        </div>

        {category === 'iphone' && selectedModel ? (
          <div className="estimate-results" aria-live="polite">
            <p className="estimate-result-title">
              Tarifs pour {selectedModel.label}
            </p>
            <div className="result-cards">
              <article className="result-card">
                <p>Écran</p>
                <strong>{selectedModel.screen}</strong>
                <span>Pose comprise</span>
              </article>
              <article className="result-card">
                <p>Batterie</p>
                <strong>{selectedModel.battery}</strong>
                <span>Remplacement</span>
              </article>
              <article className="result-card">
                <p>Vitre arrière</p>
                <strong>{selectedModel.backGlass}</strong>
                <span>{selectedModel.backGlassNote || 'Remplacement'}</span>
              </article>
            </div>
            <div className="stack-actions estimate-actions">
              <a className="btn btn-red" href={smsForRepair(selectedModel.label)}>
                Envoyer un SMS pour mon {selectedModel.label}
              </a>
              <a className="btn btn-outline" href={`tel:${business.phoneTel}`}>
                Appeler
              </a>
            </div>
          </div>
        ) : null}

        {category === 'iphone' && !selectedModel ? (
          <p className="estimate-hint">
            Sélectionnez votre iPhone pour voir les tarifs écran, batterie et vitre
            arrière.
          </p>
        ) : null}

        <details className="price-disclosure">
          <summary>Voir toute la grille tarifaire</summary>
          <div className="price-disclosure-body">
            {priceTabs.map((tab) => (
              <div className="price-panel" key={tab.id}>
                <h3>{tab.label}</h3>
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
        </details>
      </div>
    </section>
  );
}
