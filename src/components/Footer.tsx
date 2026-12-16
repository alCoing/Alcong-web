import { Link } from 'react-router-dom';

import { footerLinks, site } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t-hairline border-line bg-surface-warm py-8 text-[15px] text-ink-secondary">
      <div className="container-page flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="m-0 font-hand text-[28px] font-bold text-ink">{site.name}</p>
          <p className="m-0">{site.tagline}</p>
        </div>
        <nav aria-label="약관 및 안내">
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="text-ink-secondary hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page mt-5 border-t border-dashed border-line-dashed pt-4 text-sm">
        <p className="m-0">
          운영 {site.operator} · 문의{' '}
          {site.contactEmail ? (
            <a href={`mailto:${site.contactEmail}`} className="text-ink-secondary">
              {site.contactEmail}
            </a>
          ) : (
            site.contactEmailPlaceholder
          )}
        </p>
        <p className="m-0">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
