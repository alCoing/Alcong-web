import { site } from '@/config/site';

const stores = [
  { key: 'ios', label: 'App Store', url: site.stores.ios },
  { key: 'android', label: 'Google Play', url: site.stores.android },
] as const;

export function StoreButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      {stores.map((s) =>
        s.url ? (
          <a key={s.key} className="btn" href={s.url} rel="noopener">
            {s.label}에서 받기
          </a>
        ) : (
          <span key={s.key} className="btn" aria-disabled="true" role="link">
            {s.label} · 곧 만나요
          </span>
        ),
      )}
    </div>
  );
}
