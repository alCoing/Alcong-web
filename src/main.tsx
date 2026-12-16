import { ViteReactSSG } from 'vite-react-ssg';

import '@fontsource/nanum-pen-script';
import './index.css';
import { routes } from './routes';

// 빌드할 때 모든 페이지를 정적 HTML로 미리 만들어요.
export const createRoot = ViteReactSSG({ routes });
