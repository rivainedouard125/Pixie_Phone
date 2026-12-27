import { deviceAnchors } from '../data/pixiephone.ts';
import { requestEstimate } from '../estimateEvents.js';
import { DeviceIcon } from './Icons.jsx';

export default function DeviceAnchors() {
  return (
    <section className="section" id="appareils">
      <div className="wrap">
        <div className="section-heading">
          <h2>Ce que nous réparons</h2>
          <p className="section-intro">
            Choisissez votre appareil : l’estimateur s’ouvre tout de suite sur la
            bonne catégorie.
          </p>
        </div>
        <div className="device-strip">
          {deviceAnchors.map((device) => (
            <button
              key={device.id}
              className="device-card"
              type="button"
              onClick={() => requestEstimate(device.category)}
            >
              <span className="device-icon">
                <DeviceIcon name={device.icon} />
              </span>
              <strong>{device.label}</strong>
              <span>{device.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
