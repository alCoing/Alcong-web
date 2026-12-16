# AGENTS.md — 알콩 웹 작업 지침

이 저장소는 알콩 앱의 웹사이트(React + TypeScript + Tailwind 정적 사이트, vite-react-ssg)입니다. 소개 페이지와 개인정보 처리방침·이용약관·고객지원·계정 삭제 안내를 담아요.

## 규칙

- 사용자에게는 한국어로 답하고, 화면 문구는 앱과 같은 부드러운 말투(`~해요`)로 씁니다. 법적 문서만 `~합니다`체를 씁니다.
- 디자인은 앱(`Alcong-app/src/theme`)을 따라요. 색·간격·모서리는 `src/styles/tokens.css`의 변수를 쓰고, 새 값이 필요하면 앱 토큰과 같은 값을 먼저 추가하세요.
- 서버·API는 이 저장소에서 만들지 않아요. 정적 사이트입니다.
- 수집 항목과 보유 기간 같은 사실은 **앱 코드와 서버 스키마에서 확인한 것만** 씁니다. 확인하지 못한 건 `[대괄호]` 자리표시자로 남기고 PR에 알려 주세요.
- `src/pages/Legal.tsx`의 `draft`는 자리표시자가 모두 채워지고 검토가 끝나기 전에는 `false`로 바꾸지 않습니다.
- 비밀 값(키, 토큰, 이메일 계정 등)은 저장소에 올리지 않아요. 이 저장소는 공개일 수 있습니다.
- 앱 폰트(온글잎 박다현체) 파일은 라이선스를 확인하기 전까지 웹 저장소에 올리지 않아요. 웹은 나눔손글씨 펜(OFL)을 써요.

## Git 규칙

- 작업은 이슈 → `develop`에서 브랜치 → PR 순서입니다. PR 본문에 `Closes #이슈번호`가 꼭 있어야 해요.
- 브랜치 이름: `<타입>/<이슈번호>-<짧은 설명>` 예) `feat/3-landing-widgets`
- 커밋 메시지는 제목 한 줄: `<이모지> <타입>: <내용>` (✨ feat · 🐛 fix · 🎨 design · 🔧 chore · 📝 docs · 🚀 release).
- 커밋 메시지, PR 제목, 브랜치 이름에 개발 단계 번호("N단계")를 쓰지 않아요.
- PR은 merge commit으로 머지하고, 사용자가 허락하기 전에는 머지하지 않아요.
- PR 본문은 `.github/pull_request_template.md` 섹션 그대로 쓰고, 이슈도 `.github/ISSUE_TEMPLATE` 항목대로 씁니다.
- PR 순서: CI 통과 → 셀프 리뷰 → 반영 → CI 재통과 → 알림.

## 완료 기준

PR 전에 아래를 모두 통과시켜요.

```bash
npm run typecheck
npm run lint -- --max-warnings 0
npm run format:check
npm run build
```

화면을 바꿨다면 모바일(390px)과 데스크톱에서 직접 확인하세요.
