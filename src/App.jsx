import { useEffect, useId, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  business,
  faqs,
  navLinks,
  perks,
  priceTabs,
  qualireparItems,
  smsDevisHref,
  smsDiyHref,
  smsHref,
  telHref,
  testimonial,
  trustBadges,
} from './data/pixiephone.ts';
import './App.css';

function Wordmark({ className = '' }) {
  return (
    <picture>
      <source srcSet="/images/wordmark.webp" type="image/webp" />
      <img
        className={`wordmark ${className}`.trim()}
        src="/images/wordmark.png"
        alt="Pixie Phone"
        width="220"
        height="48"
      />
    </picture>
  );
}

function PriceTable({ tab }) {
  return (
    <div className="price-panel" role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`}>
      {tab.note ? <p className="price-note">{tab.note}</p> : null}
      <ul className="price-list">
        {tab.rows.map((row) => (
          <li key={row.label}>
            <span>{row.label}</span>
            <strong>{row.price}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HostedAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    setEnabled(host.endsWith('pixiephone.fr') || host.endsWith('vercel.app'));
  }, []);

  return enabled ? <Analytics /> : null;
}

function LegalModal({ open, onClose, titleId }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id={titleId}>Mentions légales</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>
        <div className="modal-body">
          <p>
            <strong>Éditeur :</strong> Pixie Phone — {business.addressLine}, {business.postalCode}{' '}
            {business.city}.
          </p>
          <p>
            <strong>Contact :</strong>{' '}
            <a href={telHref}>{business.phoneDisplay}</a> ·{' '}
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p>
            <strong>Directeur de la publication :</strong> Pixie Phone.
          </p>
          <p>
            <strong>Hébergement :</strong> le site est hébergé par Vercel Inc., 440 N Barranca Ave
            #4133, Covina, CA 91723, États-Unis.
          </p>
          <p>
            Les prix affichés sont indicatifs, pose comprise lorsqu&apos;elle est mentionnée, et
            peuvent être confirmés par un devis gratuit. TVA non applicable, art. 293B du CGI.
          </p>
          <p>
            Les réparations Pixie Phone sont garanties 3 mois, hors casse accidentelle, oxydation ou
            problème logiciel ultérieur. Une sauvegarde des données est recommandée avant dépôt.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(priceTabs[0].id);
  const [legalOpen, setLegalOpen] = useState(false);
  const legalTitleId = useId();
  const currentTab = priceTabs.find((tab) => tab.id === activeTab) ?? priceTabs[0];

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#haut" aria-label="Pixie Phone, accueil">
            <img src="/images/icon-p.webp" alt="" width="36" height="36" />
            <Wordmark />
          </a>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-call header-call" href={telHref}>
            {business.phoneDisplay}
          </a>
        </div>
        <nav className="mobile-nav wrap" aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.shortLabel}
            </a>
          ))}
        </nav>
      </header>

      <main id="contenu">
        <section className="hero" id="haut">
          <div className="wrap hero-grid">
            <div className="hero-intro">
              <p className="eyebrow">Les Pennes-Mirabeau · Plan de Campagne · Vitrolles</p>
              <h1>Réparation express toutes marques aux Pennes-Mirabeau</h1>
            </div>
            <figure className="hero-visual">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/hero-workshop-640.webp 640w, /images/hero-workshop.webp 900w"
                  sizes="(max-width: 860px) 92vw, 460px"
                />
                <img
                  src="/images/hero-workshop.jpg"
                  srcSet="/images/hero-workshop-640.jpg 640w, /images/hero-workshop.jpg 900w"
                  sizes="(max-width: 860px) 92vw, 460px"
                  alt="Mascotte Pixie Phone dans l'atelier de réparation"
                  width="900"
                  height="900"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </figure>
            <div className="hero-copy">
              <p className="lede">
                Écran cassé, batterie HS ou connecteur de charge ? Pixie Phone répare téléphones,
                tablettes, consoles, ordinateurs et drones. Tarifs clairs, devis gratuit, ouvert 7j/7.
              </p>
              <ul className="badge-row">
                {trustBadges.map((badge) => (
                  <li key={badge}>{badge}</li>
                ))}
              </ul>
              <div className="hero-actions">
                <a className="btn btn-call" href={telHref}>
                  Appeler le {business.phoneDisplay}
                </a>
                <a className="btn btn-ghost" href="#tarifs">
                  Voir les tarifs
                </a>
              </div>
            </div>
          </div>
      </section>

        <section className="section quali" id="qualirepar">
          <div className="wrap quali-grid">
            <div>
              <p className="eyebrow">Réparateur labellisé</p>
              <h2>Bonus Réparation QualiRépar : −25 € sur la facture</h2>
              <p>
                Pixie Phone est un <strong>Réparateur Labellisé QualiRépar</strong>, partenaire
                Ecosystem et EcoLogic. Sur les réparations éligibles,{' '}
                <strong>25 € sont déduits directement de la facture</strong>. Aucune démarche
                administrative pour le client.
              </p>
              <ul className="chip-list">
                {qualireparItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <aside className="quali-card">
              <img
                src="/images/mascot.webp"
                alt=""
                width="180"
                height="196"
                loading="lazy"
                decoding="async"
              />
              <p className="quali-amount">−25 €</p>
              <p>Déduits en caisse sur les réparations éligibles.</p>
              <a className="btn btn-call" href={telHref}>
                Vérifier mon éligibilité
              </a>
            </aside>
          </div>
        </section>

        <section className="section" id="tarifs">
          <div className="wrap">
            <p className="eyebrow">Tarifs transparents</p>
            <h2>Prix clairs, pose comprise</h2>
            <p className="section-lead">
              Écrans iPhone au choix Grade AAA+ ou Qualité Originale Apple. Pour tout autre modèle ou
              appareil, le devis est gratuit.
            </p>

            <div className="tabs" role="tablist" aria-label="Catégories de tarifs">
              {priceTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  className={activeTab === tab.id ? 'tab is-active' : 'tab'}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="price-card">
              {priceTabs.map((tab) => (
                <div key={tab.id} hidden={tab.id !== currentTab.id}>
                  <PriceTable tab={tab} />
                </div>
              ))}
            </div>

            <p className="price-footnote">
              Paiement {business.payments.join(', ')}. Diagnostic et devis gratuit.
            </p>
          </div>
        </section>

        <section className="section diy" id="pieces-diy">
          <div className="wrap diy-grid">
            <img
              className="diy-mascot"
              src="/images/mascot.webp"
              alt="Mascotte Pixie Phone"
              width="220"
              height="240"
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="eyebrow">Pièces détachées</p>
              <h2>Vous réparez vous-même ?</h2>
              <p>
                Profitez de nos tarifs fournisseurs sur les écrans, batteries, caméras et pièces
                détachées. Envoyez-nous votre modèle et la pièce recherchée par SMS ou par téléphone
                pour obtenir un prix immédiat.
              </p>
              <div className="hero-actions">
                <a className="btn btn-call" href={smsDiyHref}>
                  SMS pièce détachée
                </a>
                <a className="btn btn-ghost" href={telHref}>
                  Appeler l&apos;atelier
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="avis">
          <div className="wrap">
            <p className="eyebrow">Avis clients</p>
            <h2>{business.reviewLabel}</h2>
            <blockquote className="quote">
              <p>“{testimonial.quote}”</p>
              <footer>{testimonial.source}</footer>
            </blockquote>
            <div className="perk-grid">
              {perks.map((perk) => (
                <article key={perk.title} className="perk">
                  <h3>{perk.title}</h3>
                  <p>{perk.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="wrap">
            <p className="eyebrow">Questions fréquentes</p>
            <h2>Réparation téléphone : l&apos;essentiel</h2>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section access" id="acces">
          <div className="wrap access-grid">
            <div>
              <p className="eyebrow">Horaires & accès</p>
              <h2>Venir à l&apos;atelier</h2>
              <p className="address">
                {business.addressLine}
                <br />
                {business.postalCode} {business.city}
              </p>
              <p>
                Proche Plan de Campagne, Vitrolles, Aix-en-Provence et Marseille.
              </p>
              <a className="btn btn-call" href={business.mapsUrl} target="_blank" rel="noreferrer">
                Itinéraire Google Maps
              </a>
            </div>
            <div className="access-card">
              <h3>Horaires</h3>
              <p>Ouvert 7j/7</p>
              <dl>
                <div>
                  <dt>Lundi – Vendredi</dt>
                  <dd>{business.hoursWeek}</dd>
                </div>
                <div>
                  <dt>Samedi – Dimanche</dt>
                  <dd>{business.hoursWeekend}</dd>
                </div>
              </dl>
              <h3>Contact</h3>
              <p>
                <a href={telHref}>{business.phoneDisplay}</a>
                <br />
                <a href={`mailto:${business.email}`}>{business.email}</a>
                <br />
                <a href={business.facebook} target="_blank" rel="noreferrer">
                  Facebook Pixie Phone
                </a>
              </p>
              <div className="hero-actions">
                <a className="btn btn-call" href={telHref}>
                  Appeler
                </a>
                <a className="btn btn-ghost" href={smsDevisHref}>
                  SMS / Devis
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Wordmark />
          <p>
            {business.tagline}
            <br />
            {business.city} · {business.phoneDisplay}
          </p>
          <p>
            <button type="button" className="text-btn" onClick={() => setLegalOpen(true)}>
              Mentions légales
            </button>
            {' · '}© 2026 Pixie Phone
          </p>
        </div>
      </footer>

      <div className="mobile-bar" role="navigation" aria-label="Actions rapides">
        <a className="btn btn-call" href={telHref}>
          Appeler
        </a>
        <a className="btn btn-sms" href={smsHref}>
          SMS / Devis
        </a>
      </div>

      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} titleId={legalTitleId} />
      <HostedAnalytics />
    </>
  );
}
