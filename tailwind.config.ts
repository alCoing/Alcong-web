import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';

/**
 * 디자인 토큰 — 앱(Alcong-app/src/theme)과 같은 값을 씁니다.
 * 앱 토큰이 바뀌면 여기도 함께 바꿔 주세요. (colors.ts, layout.ts, typography.ts)
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#faf8f5',
        surface: { DEFAULT: '#ffffff', warm: '#fffdf6' },
        canvas: '#f4f6fa',
        line: { DEFAULT: '#3a3631', dashed: '#8f887e' },
        sky: '#dcebff',
        butter: '#fff1bd',
        mint: '#d7f0cb',
        peach: '#ffe2cc',
        ink: { DEFAULT: '#23252b', secondary: '#565a63', tertiary: '#6b6f7a', muted: '#9a9da6' },
        primary: { DEFAULT: '#f2588f', soft: '#ffe3ec', pale: '#ffd9e5', light: '#ffc2d6' },
        leaf: '#7dbb6e',
        highlight: '#ffe36e',
        success: { DEFAULT: '#3e7d33', soft: '#e7f5e1' },
        divider: '#e6e7ea',
        disabled: { DEFAULT: '#efefef', line: '#d4d6db' },
      },
      borderRadius: {
        polaroid: '3px',
        note: '4px',
        card: '10px',
        'card-lg': '12px',
        button: '14px',
        'button-lg': '16px',
        pill: '20px',
      },
      borderWidth: { hairline: '1.5px' },
      boxShadow: {
        pencil: '3px 3px 0 #3a3631',
        'pencil-sm': '2px 2px 0 #3a3631',
        'pencil-lg': '4px 4px 0 #3a3631',
      },
      fontFamily: {
        // 앱은 온글잎 박다현체 하나를 씁니다. 파일이 없으면 시스템 한글 글꼴로 보여요.
        hand: [
          'Nanum Pen Script',
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'Noto Sans KR',
          'sans-serif',
        ],
        body: [
          'system-ui',
          '-apple-system',
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'Noto Sans KR',
          'sans-serif',
        ],
      },
      maxWidth: { page: '1040px', reading: '720px' },
    },
  },
  plugins: [typography],
} satisfies Config;
