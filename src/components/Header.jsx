import { business, navLinks } from '../data/pixiephone.ts';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="logo-link" href="#haut" aria-label="Pixie Phone, retour en haut">
          <img
            src="/images/logo-pixie-phone.png"
            alt="Pixie Phone"
            width="196"
            height="36"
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
      </div>
      <nav className="nav-mobile wrap" aria-label="Navigation mobile">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
