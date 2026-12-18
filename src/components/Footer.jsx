import Link from 'next/link';
import { KorolLogo } from './KorolLogo';

const NAV_MAP = {
  home: '/',
  vehicles: '/vehicles',
  charging: '/charging',
  business: '/business',
  about: '/about',
  app: '/#app',
  contact: '/contact'
};

export function Footer({ footer }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link className="logo" href="/" aria-label="KOROL Home">
              <KorolLogo height={38} />
            </Link>
            <p className="footer__desc">{footer.brand.tagline}</p>
            {footer.brand.socials?.length > 0 && (
              <div className="socials">
                {footer.brand.socials.map((s) => (
                  <a key={s.label} href={s.url || '#'} aria-label={s.label}>
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4>{footer.explore.title}</h4>
            <ul>
              {footer.explore.links.map((item) => (
                <li key={item.label}>
                  <Link href={NAV_MAP[item.nav] || '/'}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{footer.company.title}</h4>
            <ul>
              {footer.company.links.map((item) => (
                <li key={item.label}>
                  <Link href={NAV_MAP[item.nav] || '/'}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{footer.contact.title}</h4>
            <ul>
              {footer.contact.links.map((item) => (
                <li key={item.label}>
                  <Link href={NAV_MAP[item.nav] || '/contact'}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {footer.copyright.name}. All rights reserved.
          </span>
          <span>{footer.copyright.legal}</span>
        </div>
      </div>
    </footer>
  );
}
