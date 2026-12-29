import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { Ranking } from '../pages/Ranking';
import { HomePage } from '../pages/Home';
import { NotFound } from '../pages/NotFound';
import { PlayerProfile } from '../pages/PlayerProfile';
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'rankings', element: <Ranking /> },
      { path: 'players/:playerId', element: <PlayerProfile /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
