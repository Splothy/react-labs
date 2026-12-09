import MoviesPage from '../routes/movies/MoviesPage.jsx'
import MoviePage from '../routes/movie/MoviePage.jsx'
import SchedulePage from '../routes/schedule/SchedulePage.jsx'
import LoginPage from '../routes/login/LoginPage.jsx'
import NotFoundPage from '../shared/components/NotFoundPage.jsx'
import RootLayout from './RootLayout.jsx'
import AccountLayout from '../routes/account/AccountLayout.jsx'
import ProfilePage from '../routes/account/ProfilePage.jsx'
import HydrateFallback from '../shared/components/HydrateFallback.jsx'
import { guestOnly, requireUser } from './authMiddleware.js'

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    HydrateFallback,
    children: [
      { index: true, Component: MoviesPage },
      { path: 'movies/:movieId', Component: MoviePage },
      { path: 'schedule', Component: SchedulePage },
      { path: 'login', Component: LoginPage, middleware: [guestOnly] },
      {
        middleware: [requireUser],
        children: [
          {
            path: 'booking/:sessionId',
            lazy: {
              Component: async () =>
                (await import('../routes/booking/BookingPage.jsx')).default,
            },
          },
          {
            path: 'account',
            Component: AccountLayout,
            children: [
              { index: true, Component: ProfilePage },
              {
                path: 'tickets',
                lazy: {
                  Component: async () =>
                    (await import('../routes/account/TicketsPage.jsx')).default,
                },
              },
            ],
          },
        ],
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
