import { Seo } from '@/components/Seo';
import { StoreButtons } from '@/components/StoreButtons';
import { site } from '@/config/site';

const features = [
  {
    title: '오늘의 주제',
    body: '매일 같은 주제를 각자 그려요. 둘 다 끝내면 그림이 동시에 열려요.',
    bg: 'bg-sky',
    image: '/images/thinking.svg',
  },
  {
    title: '같이 그리기',
    body: '한 캔버스에서 서로의 선이 실시간으로 이어져요.',
    bg: 'bg-butter',
    image: '/images/hooray.svg',
  },
  {
    title: '위젯으로 만나기',
    body: '홈 화면 위젯에 상대의 최신 그림과 우리가 만난 지 며칠인지가 떠요. iOS는 잠금화면 위젯도 있어요.',
    bg: 'bg-mint',
    image: '/images/love.svg',
  },
  {
    title: '둘이 키우는 펫',
    body: '알콩이를 같이 돌보면 함께한 시간만큼 자라요.',
    bg: 'bg-peach',
    image: '/images/alkong.png',
  },
  {
    title: '채팅',
    body: '글, 사진, 그림, 스티커로 가볍게 이야기해요.',
    bg: 'bg-sky',
    image: '/images/hug.svg',
  },
  {
    title: '오늘 기분',
    body: '그날의 기분을 남기면 상대 화면에도 살짝 보여요.',
    bg: 'bg-butter',
    image: '/images/miss.svg',
  },
];

const steps = [
  { n: '1', title: '연결해요', body: '초대 코드를 주고받으면 두 사람만의 공간이 열려요.' },
  { n: '2', title: '그려요', body: '매일 오늘의 주제를 그리거나, 마음 가는 대로 그려서 보내요.' },
  { n: '3', title: '만나요', body: '위젯과 알림으로 서로의 그림이 하루 안에 도착해요.' },
];

const moods = [
  { id: 'good', label: '좋아' },
  { id: 'flutter', label: '설레' },
  { id: 'calm', label: '평온' },
  { id: 'tired', label: '피곤' },
  { id: 'sad', label: '슬퍼' },
  { id: 'angry', label: '화나' },
];

export function Home() {
  return (
    <>
      <Seo />

      <section className="overflow-hidden border-b-hairline border-line bg-primary-soft">
        <div className="container-page grid items-center gap-8 py-10 md:grid-cols-[1.1fr_1fr] md:py-16">
          <div>
            <p className="mb-4 inline-block rounded-pill border-hairline border-line bg-surface-warm px-4 py-0.5 font-hand text-2xl">
              커플을 위한 손그림 다이어리
            </p>
            <h1 className="mb-4 text-[clamp(54px,9vw,92px)]">
              둘이서 쓰는
              <br />
              <span className="text-primary">그림일기</span>
            </h1>
            <p className="mb-6 text-[19px] text-ink-secondary">
              말로 다 못한 하루를 그림으로 보내요.
              <br />
              매일 같은 주제를 그리고, 위젯으로 서로의 그림을 만나요.
            </p>
            <StoreButtons />
          </div>
          <div className="relative h-[260px] md:h-[340px]" aria-hidden="true">
            <img
              src="/images/alkong.png"
              alt=""
              width={220}
              height={260}
              className="absolute left-0 top-10 w-[46%] -rotate-6 drop-shadow-[3px_4px_0_rgba(58,54,49,0.12)]"
            />
            <img
              src="/images/dalkong.png"
              alt=""
              width={220}
              height={260}
              className="absolute left-[27%] top-0 z-[1] w-[46%] rotate-3 drop-shadow-[3px_4px_0_rgba(58,54,49,0.12)]"
            />
            <img
              src="/images/kongkong.png"
              alt=""
              width={220}
              height={260}
              className="absolute right-0 top-[60px] w-[46%] rotate-[8deg] drop-shadow-[3px_4px_0_rgba(58,54,49,0.12)]"
            />
          </div>
        </div>
      </section>

      <section className="py-[72px]" aria-labelledby="features-title">
        <div className="container-page">
          <h2 id="features-title" className="mb-8 text-center text-[clamp(38px,6vw,52px)]">
            알콩에서는 이런 걸 해요
          </h2>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 p-0">
            {features.map((f) => (
              <li
                key={f.title}
                className={`${f.bg} rounded-card border-hairline border-line p-6 shadow-pencil`}
              >
                <img
                  src={f.image}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="mb-3 h-16 w-auto"
                />
                <h3 className="mb-3 text-[34px]">{f.title}</h3>
                <p className="m-0 text-base text-ink-secondary">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-y-hairline border-line bg-butter py-[72px]"
        aria-labelledby="how-title"
      >
        <div className="container-page">
          <h2 id="how-title" className="mb-8 text-center text-[clamp(38px,6vw,52px)]">
            이렇게 시작해요
          </h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
            {steps.map((s) => (
              <li
                key={s.n}
                className="rounded-polaroid border-hairline border-line bg-surface p-6 shadow-pencil odd:-rotate-1 even:rotate-1"
              >
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-hairline border-line bg-primary font-hand text-3xl font-bold text-white">
                  {s.n}
                </span>
                <h3 className="mb-3 text-[34px]">{s.title}</h3>
                <p className="m-0 text-ink-secondary">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-[72px]" aria-labelledby="mood-title">
        <div className="container-page">
          <h2 id="mood-title" className="mb-8 text-center text-[clamp(38px,6vw,52px)]">
            오늘 기분은 어때요?
          </h2>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-5 p-0">
            {moods.map((m) => (
              <li key={m.id} className="flex flex-col items-center gap-2 font-hand text-2xl">
                <img
                  src={`/images/moods/${m.id}.png`}
                  alt=""
                  width={84}
                  height={84}
                  loading="lazy"
                  className="rounded-polaroid border-hairline border-line bg-surface p-1 shadow-pencil-sm"
                />
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t-hairline border-line bg-primary-pale py-[72px] text-center">
        <div className="container-page flex flex-col items-center gap-3">
          <h2 className="m-0 text-[clamp(38px,6vw,56px)]">{site.tagline}, 알콩</h2>
          <p className="mb-4 mt-0 text-ink-secondary">두 사람의 하루가 한 권의 일기가 돼요.</p>
          <StoreButtons center />
        </div>
      </section>
    </>
  );
}
