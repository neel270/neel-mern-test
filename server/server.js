const http = require('http');

const chalk = require('chalk').default;
const cors = require('cors');

const { clusteringApp } = require('./app');
const { log } = require('./helpers/logs.helper');
// Setup an express server and define port to listen all incoming requests for this application
const setUpExpress = async () => {
  const port = process.env.APP_PORT || 3000;
  const app = clusteringApp();
  app.use(cors());
  const server = http.createServer(app);
  server.listen(port, () => {
    log('READY', `App running on port ${chalk.redBright(port)} 🚀`);
  });
  // Handle 404 - Keep this as a last route
  app.use((req, res, next) => {
    res.status(404).json({
      message: 'Not Found',
      path: req.originalUrl,
      method: req.method,
    });
    next();
  });
  // const server = app.listen(port, () => {
  //   console.log(`App running on port ${chalk.redBright(port)}...`);
  // });
  // In case of an error
  app.on('error', (appErr, appCtx) => {
    log('SERVER_ERROR', 'app error', appErr.stack);
    log('SERVER_ERROR', 'on url', appCtx.req.url);
    log('SERVER_ERROR', 'with headers', appCtx.req.headers);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', async err => {
    log(
      'SERVER_ERROR',
      chalk.bgRed('UNHANDLED REJECTION! 💥 Shutting down...')
    );
    log('SERVER_ERROR', err.name, err.message);

    // Close server & exit process
    server.close(() => {
      process.exit(1);
    });
  });

  process.on('SIGTERM', () => {
    log('SERVER_ERROR', '👋 SIGTERM RECEIVED. Shutting down gracefully');
    server.close(() => {
      log('SERVER_ERROR', '💥 Process terminated!');
    });
  });
};
// if (cluster.isMaster) {
//   console.log(`Number of CPUs is ${totalCPUs}`);
//   console.log(`Master ${process.pid} is running`);

//   // Fork workers.
//   // eslint-disable-next-line no-plusplus
//   for (let i = 0; i < totalCPUs; i++) {
//     cluster.fork();
//   }

//   cluster.on('exit', (worker) => {
//     console.log(`worker ${worker.process.pid} died`);
//     console.log("Let's fork another worker!");
//     cluster.fork();
//   });
// } else {
// Setup server configurations and share port address for incoming requests
setTimeout(() => {
  setUpExpress();
}, 700);
// }
