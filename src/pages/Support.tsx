import { Link } from 'react-router-dom';

import { Seo } from '@/components/Seo';
import { site } from '@/config/site';

const faqs: { q: string; a: string; link?: { to: string; label: string } }[] = [
  {
    q: '상대와 어떻게 연결하나요?',
    a: '한 사람이 초대 코드를 만들어 상대에게 알려 주고, 상대가 앱에서 코드를 입력하면 연결돼요.',
  },
  {
    q: '푸시 알림이 오지 않아요.',
    a: '기기의 설정 앱에서 알콩의 알림이 켜져 있는지 확인해 주세요. 앱의 설정에서도 알림 종류를 켜고 끌 수 있어요. 그래도 오지 않으면 앱을 완전히 종료했다가 다시 열어 로그인 상태를 확인해 주세요.',
  },
  {
    q: '위젯이 바로 바뀌지 않아요.',
    a: '위젯은 운영체제가 갱신 시점을 정해서, 상대가 그림을 보내도 몇 초에서 몇 분 늦게 바뀔 수 있어요. 앱을 한 번 열면 최신 그림으로 갱신돼요.',
  },
  {
    q: '연결을 끊고 싶어요.',
    a: '설정에서 커플 연결을 해제할 수 있어요. 해제하면 두 사람이 함께 만든 데이터는 30일 보관한 뒤 삭제돼요.',
  },
  {
    q: '계정을 지우고 싶어요.',
    a: '설정의 회원 탈퇴에서 바로 지울 수 있어요. 자세한 방법은 계정 삭제 안내를 확인해 주세요.',
    link: { to: '/delete-account/', label: '계정 삭제 안내' },
  },
  {
    q: '로그인이 안 돼요.',
    a: '인터넷 연결을 확인하고 앱을 최신 버전으로 업데이트해 주세요. 계속 안 되면 사용한 로그인 방법(카카오, 구글, 애플)과 기기 종류를 적어 문의해 주세요.',
  },
];

export function Support() {
  return (
    <>
      <Seo title="고객지원" description="알콩 이용 중 궁금한 점과 문의 방법을 안내해요." />
      <div className="mx-auto max-w-reading px-5 pb-24 pt-10">
        <h1 className="text-[54px]">고객지원</h1>
        <p className="mb-8 text-ink-secondary">
          궁금한 점이 있으면 먼저 아래 질문을 확인해 보세요.
        </p>

        <section aria-labelledby="faq-title">
          <h2 id="faq-title" className="mb-4 text-[36px]">
            자주 묻는 질문
          </h2>
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group mb-3 rounded-card border-hairline border-line bg-surface px-4"
            >
              <summary className="cursor-pointer list-inside py-4 font-hand text-[28px] font-bold group-open:mb-3 group-open:border-b group-open:border-dashed group-open:border-line-dashed">
                {f.q}
              </summary>
              <p className="mb-4 mt-0 text-ink-secondary">
                {f.a}
                {f.link && (
                  <>
                    {' '}
                    <Link to={f.link.to}>{f.link.label}</Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </section>

        <section
          aria-labelledby="contact-title"
          className="mt-10 rounded-card border-hairline border-line bg-butter p-6"
        >
          <h2 id="contact-title" className="mb-4 text-[36px]">
            문의하기
          </h2>
          <p>
            찾는 답이 없다면 이메일로 알려 주세요. 아래 내용을 함께 적어 주시면 빨리 도울 수 있어요.
          </p>
          <ul className="mb-4 list-disc pl-5 text-ink-secondary">
            <li>사용 중인 기기와 운영체제 버전 (예: iPhone 15, iOS 19)</li>
            <li>앱 버전 (설정 화면에서 확인)</li>
            <li>어떤 화면에서 어떤 일이 있었는지, 가능하면 화면 캡처</li>
          </ul>
          <p className="m-0">
            {site.contactEmail ? (
              <a className="btn" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            ) : (
              <span className="inline-block rounded-button border-hairline border-line bg-highlight px-3 py-0.5">
                {site.contactEmailPlaceholder}
              </span>
            )}
          </p>
        </section>

        <p className="mt-8 text-[15px] text-ink-tertiary">
          <Link to="/privacy/">개인정보 처리방침</Link> · <Link to="/terms/">이용약관</Link> ·{' '}
          <Link to="/delete-account/">계정 삭제 안내</Link>
        </p>
      </div>
    </>
  );
}
