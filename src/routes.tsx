import type { RouteRecord } from 'vite-react-ssg';

import { Layout } from '@/components/Layout';
import { DeleteAccount, Privacy, Terms } from '@/pages/Legal';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';
import { Support } from '@/pages/Support';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'support', element: <Support /> },
      { path: 'delete-account', element: <DeleteAccount /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
