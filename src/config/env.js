const dotenv = require('dotenv');

dotenv.config();

const requiredEnvVars = [
  'API_PORT',
  'MONGO_URI',
];

function validateEnv() {
  const missing = requiredEnvVars.filter((envVar) => !process.env[envVar]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

module.exports = {
  validateEnv,
  env: {
    apiPort: Number(process.env.API_PORT || 3000),
    mongoUri: process.env.MONGO_URI,
    nodeEnv: process.env.NODE_ENV || 'development',
  },
};
