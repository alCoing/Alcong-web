# 알콩 웹 (Alcong-web)

커플을 위한 그림일기 앱 **알콩**의 웹사이트입니다. 소개(홍보) 페이지와, 스토어 등록에 필요한 법적·지원 페이지를 담고 있어요.

- 앱: [Alcong-app](https://github.com/alCoing/Alcong-app)
- 서버: Alcong-server

## 페이지

| 주소               | 내용                                           | 파일                            |
| ------------------ | ---------------------------------------------- | ------------------------------- |
| `/`                | 소개 (기능, 시작 방법, 스토어 버튼)            | `src/pages/Home.tsx`            |
| `/privacy/`        | 개인정보 처리방침                              | `src/content/privacy.md`        |
| `/terms/`          | 이용약관                                       | `src/content/terms.md`          |
| `/support/`        | 고객지원 (FAQ, 문의)                           | `src/pages/Support.tsx`         |
| `/delete-account/` | 계정 삭제 안내 (Google Play 데이터 삭제 URL용) | `src/content/delete-account.md` |

스토어 등록에는 개인정보 처리방침 URL(Google Play, App Store), 지원 URL(App Store), 계정 삭제 URL(Google Play)이 필요해요. 위 주소를 그대로 쓰면 됩니다.

## 실행

필요한 것: Node.js 24 (`.nvmrc`)

```bash
npm install
npm run dev        # http://localhost:4321
```

| 명령                              | 내용                       |
| --------------------------------- | -------------------------- |
| `npm run dev`                     | 개발 서버                  |
| `npm run build`                   | 정적 사이트 생성 (`dist/`) |
| `npm run preview`                 | 만든 사이트 미리보기       |
| `npm run typecheck`               | TypeScript 검사            |
| `npm run lint`                    | ESLint                     |
| `npm run format` / `format:check` | Prettier                   |

Windows에서 "Application Control 정책이 파일을 막았다"는 오류가 나는 PC가 있어서, `package.json`의 `overrides`로 Rollup을 네이티브 대신 WASM 버전(`@rollup/wasm-node`)으로 바꿔 두었어요. 이 설정 덕분에 그런 PC에서도 실행돼요.

## 디자인 시스템

앱(`Alcong-app/src/theme`)과 같은 값을 `src/styles/tokens.css`에 CSS 변수로 옮겨 쓰고 있어요. 색·간격·모서리는 직접 값을 쓰지 말고 변수를 쓰세요. 앱 토큰이 바뀌면 이 파일도 같이 바꿔 주세요.

- 색: 종이색 배경, 연필선(`--line`), 파스텔 면, 메인 핑크
- 모양: 연필로 그은 듯한 1.5px 선, 살짝 기울어진 폴라로이드 카드, 오프셋 그림자
- 캐릭터·기분 이미지는 앱 에셋(`Alcong-app/assets/images`)을 `public/images`에 복사해서 씁니다.

### 폰트

앱 글꼴은 **온글잎 박다현체**예요. 라이선스를 확인하기 전까지 폰트 파일은 저장소에 올리지 않습니다 (`.gitignore`).

1. 폰트 파일을 `public/fonts/OwnglyphPDH.woff2` (또는 `.ttf`)로 넣으면 제목에 적용돼요.
2. 파일이 없으면 시스템 한글 글꼴로 보여요. 배포 환경에 폰트가 필요하면 배포 단계에서 넣어 주세요.

## 공개 전에 채울 것

법적 문서에 `[대괄호]`로 남긴 자리표시자가 있어요. 모두 채우고, `src/pages/Legal.tsx`의 `draft`를 `false`로 바꾸면 안내 문구와 검색 제외(`noindex`)가 사라집니다.

- [ ] `src/config/site.ts`: 운영 주체, 문의 이메일, 개인정보 보호책임자, 시행일, 스토어 주소
- [ ] `privacy.md`: 호스팅·파일 저장소 업체와 지역, 14세 미만 정책, 법령상 보관 항목, 안전성 조치
- [ ] `terms.md`: 가입 연령, 홍보 목적 이용 여부, 관할 법원
- [ ] `delete-account.md`: 문의 이메일, 처리 기한
- [ ] 법무 검토 (이 초안은 법률 자문이 아니에요)
- [ ] 배포 주소를 정하고 `VITE_SITE_URL` 환경변수 넣기 (robots.txt·사이트맵은 빌드 때 자동 생성)

수집 항목과 보유 기간은 앱 코드와 서버 스키마를 기준으로 썼어요. 앱이나 서버 동작이 바뀌면 문서도 같이 고쳐 주세요.

## 배포

아직 정하지 않았어요. 정적 파일(`dist/`)이라 GitHub Pages, Cloudflare Pages, Vercel, Netlify 어디든 올릴 수 있어요. 배포 주소가 정해지면 `VITE_SITE_URL`을 넣어 빌드하세요 (사이트맵과 canonical 주소에 쓰여요).

## 작업 방식

이슈 → `develop`에서 브랜치 → PR 순서로 해요. PR 본문에 `Closes #이슈번호`를 적고, 커밋 메시지는 `<이모지> <타입>: <내용>` 한 줄로 써요. 자세한 규칙은 [AGENTS.md](AGENTS.md)를 보세요.
