import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/**
 * 폰트 파일은 라이선스를 확인하기 전까지 저장소에 없어서, public/fonts에 있을 때만 불러옵니다.
 * (파일이 없는데 @font-face를 넣으면 페이지마다 404 요청이 생겨요.)
 */
function handFont(): Plugin {
  return {
    name: 'alcong-hand-font',
    transformIndexHtml() {
      const file = ['OwnglyphPDH.woff2', 'OwnglyphPDH.ttf'].find((f) =>
        fs.existsSync(path.resolve(__dirname, 'public/fonts', f)),
      );
      if (!file) return [];
      const format = file.endsWith('.woff2') ? 'woff2' : 'truetype';
      return [
        {
          tag: 'style',
          injectTo: 'head',
          children: `@font-face{font-family:'OwnglyphPDH';src:url('/fonts/${file}') format('${format}');font-display:swap;}`,
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [react(), handFont()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  // 페이지를 빌드할 때 정적 HTML로 미리 만들어요 (검색 노출, 스토어 심사용)
  ssgOptions: { dirStyle: 'nested', script: 'async' },
});
