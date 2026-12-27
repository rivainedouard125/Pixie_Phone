import { useMemo, useState } from 'react';
import {
  business,
  diyBrands,
  diyParts,
  diyQualities,
  diyTiles,
} from '../data/pixiephone.ts';
import { PartIcon } from './Icons.jsx';

const emptyForm = {
  brand: '',
  model: '',
  part: '',
  quality: 'Conseil de l’atelier',
};

function buildMessage(form) {
  return [
    'Bonjour Pixie Phone, je souhaite le tarif d’une pièce détachée DIY.',
    `Marque : ${form.brand}`,
    `Modèle : ${form.model.trim()}`,
    `Pièce : ${form.part}`,
    `Qualité : ${form.quality}`,
  ].join('\n');
}

export default function Parts() {
  const [form, setForm] = useState(emptyForm);
  const ready = Boolean(form.brand && form.model.trim() && form.part);

  const message = useMemo(() => buildMessage(form), [form]);
  const smsHref = `sms:+33615321682?&body=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${business.email}?subject=${encodeURIComponent(
    'Demande de pièce détachée DIY',
  )}&body=${encodeURIComponent(message)}`;

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <section className="section" id="pieces">
      <div className="wrap section-card parts-boutique">
        <p className="kicker">Pièces détachées DIY</p>
        <h2>Le comptoir pièces de l’atelier</h2>
        <p className="section-intro">
          Vous réparez vous-même ? Indiquez l’appareil et la pièce : nous vous
          répondons avec le tarif fournisseur et la disponibilité.
        </p>

        <div className="diy-tiles">
          {diyTiles.map((tile) => (
            <article className="diy-tile" key={tile.id}>
              <span className="device-icon">
                <PartIcon name={tile.icon} />
              </span>
              <strong>{tile.title}</strong>
              <span>{tile.text}</span>
            </article>
          ))}
        </div>

        <form className="diy-builder" onSubmit={(event) => event.preventDefault()}>
          <div className="diy-step">
            <p className="estimate-label">
              <span>1</span> Marque
            </p>
            <div className="model-pills" role="group" aria-label="Marque de l’appareil">
              {diyBrands.map((brand) => (
                <button
                  key={brand}
                  className={`model-pill ${form.brand === brand ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={form.brand === brand}
                  onClick={() => setForm((current) => ({ ...current, brand }))}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="diy-step">
            <label className="estimate-label" htmlFor="diy-model">
              <span>2</span> Modèle
            </label>
            <input
              id="diy-model"
              className="diy-input"
              type="text"
              name="model"
              autoComplete="off"
              placeholder="Ex. iPhone 14 Pro, Galaxy S23"
              value={form.model}
              onChange={update('model')}
            />
          </div>

          <div className="diy-step">
            <p className="estimate-label">
              <span>3</span> Pièce et qualité
            </p>
            <div className="model-pills" role="group" aria-label="Pièce souhaitée">
              {diyParts.map((part) => (
                <button
                  key={part}
                  className={`model-pill ${form.part === part ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={form.part === part}
                  onClick={() => setForm((current) => ({ ...current, part }))}
                >
                  {part}
                </button>
              ))}
            </div>
            <div className="model-pills quality-pills" role="group" aria-label="Qualité souhaitée">
              {diyQualities.map((quality) => (
                <button
                  key={quality}
                  className={`model-pill ${form.quality === quality ? 'is-active' : ''}`}
                  type="button"
                  aria-pressed={form.quality === quality}
                  onClick={() => setForm((current) => ({ ...current, quality }))}
                >
                  {quality}
                </button>
              ))}
            </div>
          </div>

          <div className="stack-actions parts-actions">
            {ready ? (
              <>
                <a className="btn btn-red" href={smsHref}>
                  Demander le tarif par SMS
                </a>
                <a className="btn btn-outline" href={mailHref}>
                  Par e-mail
                </a>
              </>
            ) : (
              <>
                <button className="btn btn-red" type="button" disabled>
                  Demander le tarif par SMS
                </button>
                <button className="btn btn-outline" type="button" disabled>
                  Par e-mail
                </button>
              </>
            )}
          </div>
          <p className="diy-help">
            Pas encore le modèle exact ? Appelez le{' '}
            <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a> ou
            passez à l’atelier.
          </p>
        </form>
      </div>
    </section>
  );
}
