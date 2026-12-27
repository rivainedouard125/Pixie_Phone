import { business } from '../data/pixiephone.ts';

export default function Contact() {
  return (
    <section className="section section-soft" id="contact">
      <div className="wrap">
        <h2>Horaires, adresse & contact</h2>
        <p className="section-intro">
          Ouvert du lundi au samedi, de 8h00 à 18h00. Fermé le dimanche.
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Adresse</h3>
            <p>
              {business.addressLine}
              <br />
              {business.city}
            </p>
            <p className="section-intro">{business.areaHint}</p>
            <a className="btn btn-red" href={business.mapsUrl} target="_blank" rel="noreferrer">
              Ouvrir dans Google Maps
            </a>
          </div>
          <div className="contact-card">
            <h3>Horaires</h3>
            <table className="hours-table">
              <tbody>
                {business.hours.map((row) => (
                  <tr key={row.days}>
                    <th scope="row">{row.days}</th>
                    <td>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        </div>
      </div>
    </section>
  );
}
