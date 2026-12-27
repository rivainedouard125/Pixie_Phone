import { useState } from 'react';
import { business, navLinks } from '../data/pixiephone.ts';

export default function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="logo-link" href="#haut" aria-label="Pixie Phone, retour en haut" onClick={close}>
          <img
            src="/images/logo-pixie-phone.png"
            alt="Pixie Phone"
            width="168"
            height="31"
          />
        </a>
        <nav className="nav-desktop" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-red header-phone" href={`tel:${business.phoneTel}`}>
          {business.phoneDisplay}
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav
        id="menu-mobile"
        className={`nav-mobile ${open ? 'is-open' : ''}`}
        aria-label="Navigation mobile"
        hidden={!open}
      >
        <div className="wrap nav-mobile-inner">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
