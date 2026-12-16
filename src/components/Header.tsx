import { Link, NavLink } from 'react-router-dom';

import { nav, site } from '@/config/site';

export function Header() {
  return (
    <header className="border-b-hairline border-line bg-surface-warm">
      <div className="container-page flex min-h-[68px] items-center justify-between">
        <Link
          to="/"
          aria-label={`${site.name} 홈`}
          className="inline-flex items-center gap-2 font-hand text-[38px] font-bold text-ink no-underline hover:text-ink"
        >
          <img
            src="/images/app-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-[10px] border-hairline border-line"
          />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="주 메뉴">
          <ul className="m-0 flex list-none gap-2 p-0">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `inline-block rounded-pill px-4 py-1.5 font-hand text-2xl no-underline hover:bg-primary-soft hover:text-ink ${
                      isActive ? 'bg-primary-light text-ink' : 'text-ink-secondary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
