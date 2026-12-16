import { Link } from 'react-router-dom';

import { Seo } from '@/components/Seo';

export function NotFound() {
  return (
    <>
      <Seo title="페이지를 찾을 수 없어요" noindex />
      <section className="container-page flex flex-col items-center gap-3 pb-[120px] pt-24 text-center">
        <img src="/images/waiting.svg" alt="" width={160} height={160} />
        <h1 className="m-0 text-[44px]">길을 잃었어요</h1>
        <p className="mb-4 mt-0 text-ink-secondary">찾으시는 페이지가 없거나 옮겨졌어요.</p>
        <Link to="/" className="btn">
          처음으로 가기
        </Link>
      </section>
    </>
  );
}
