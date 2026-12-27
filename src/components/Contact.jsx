import { business } from '../data/pixiephone.ts';

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap section-card">
        <h2>Horaires, Adresse & Accès</h2>
        <p className="section-intro">{business.hoursAccess}</p>
        <div className="contact-grid access-grid">
          <div className="contact-card">
            <h3>Adresse</h3>
            <p>
              {business.addressLine}
              <br />
              {business.city}
            </p>
            <p className="section-intro">{business.areaHint}</p>
            <p className="access-hours">{business.hoursAccess}</p>
            <a className="btn btn-red" href={business.mapsUrl} target="_blank" rel="noreferrer">
              Itinéraire Google Maps
            </a>
            <ul className="contact-list">
              <li>
                Téléphone :{' '}
                <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
              </li>
              <li>
                E-mail : <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>
                Facebook :{' '}
                <a href={business.facebook} target="_blank" rel="noreferrer">
                  Page Pixie Phone
                </a>
              </li>
            </ul>
          </div>
          <div className="map-card">
            <iframe
              className="mini-map"
              title="Carte Pixie Phone, 626 Chemin des Pinchinades, Les Pennes-Mirabeau"
              src={business.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
