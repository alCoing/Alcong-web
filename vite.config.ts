import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  // 페이지를 빌드할 때 정적 HTML로 미리 만들어요 (검색 노출, 스토어 심사용)
  ssgOptions: { dirStyle: 'nested', script: 'async' },
});
