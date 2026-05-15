const app = require('./app');
const { connectToDatabase } = require('./config/database');
const { validateEnv, env } = require('./config/env');

async function startServer() {
  try {
    validateEnv();
    await connectToDatabase(env.mongoUri);

    app.listen(env.apiPort, () => {
      console.log(`[api] Listening on port ${env.apiPort}`);
    });
  } catch (error) {
    console.error('[api] Failed to start application:', error.message);
    process.exit(1);
  }
}

startServer();
