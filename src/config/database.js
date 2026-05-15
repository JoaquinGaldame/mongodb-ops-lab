const mongoose = require('mongoose');

async function connectToDatabase(uri) {
  mongoose.connection.on('connected', () => {
    console.log('[mongo] Connected successfully');
  });

  mongoose.connection.on('error', (error) => {
    console.error('[mongo] Connection error:', error.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[mongo] Disconnected');
  });

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });
}

async function getDatabaseHealth() {
  const readyState = mongoose.connection.readyState;
  const stateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  if (readyState !== 1) {
    return {
      status: 'down',
      state: stateMap[readyState] || 'unknown',
      ping: false,
    };
  }

  try {
    await mongoose.connection.db.admin().ping();

    return {
      status: 'up',
      state: stateMap[readyState],
      ping: true,
    };
  } catch (error) {
    return {
      status: 'degraded',
      state: stateMap[readyState],
      ping: false,
      error: error.message,
    };
  }
}

module.exports = {
  connectToDatabase,
  getDatabaseHealth,
  mongoose,
};
