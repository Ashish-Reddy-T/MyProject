import { createBrowserRouter, RouterProvider } from 'react-router';
import { Landing } from './pages/Landing';
import App from './App';

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/chat', element: <App /> },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
