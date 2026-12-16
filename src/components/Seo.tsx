import { Head } from 'vite-react-ssg';
import { useLocation } from 'react-router-dom';

import { site } from '@/config/site';

interface SeoProps {
  title?: string;
  description?: string;
  /** 검색에 노출하지 않을 페이지 (초안 등) */
  noindex?: boolean;
}

/** 배포 주소. 정해지면 빌드할 때 VITE_SITE_URL로 넣어요 (canonical, 링크 미리보기에 쓰여요) */
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://alcong.example').replace(/\/$/, '');

export function Seo({ title, description = site.description, noindex = false }: SeoProps) {
  const { pathname } = useLocation();
  const pageTitle = title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}`;
  const url = `${SITE_URL}${pathname}`;
  const image = `${SITE_URL}/images/og.png`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="ko_KR" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
