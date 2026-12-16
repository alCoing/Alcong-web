import { Outlet, ScrollRestoration } from 'react-router-dom';

import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-4 z-10 rounded-button border-hairline border-line bg-surface px-4 py-2 focus:top-4"
      >
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
