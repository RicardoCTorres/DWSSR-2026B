import homeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routes.js';
import userRouter from '../modules/users/users.routes.js';

const domainRoutes = [
  {
    basePath: '/',
    router: homeRouter,
  },
  {
    basePath: '/users',
    router: userRouter,
  },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

export default function addRoutes(app) {
  domainRoutes.forEach(({ basePath, router, enabled = true }) => {
    if (enabled) {
      app.use(basePath, router);
    }
  });
}