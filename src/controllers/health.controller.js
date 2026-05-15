const { getDatabaseHealth } = require('../config/database');

async function getHealth(_req, res, next) {
  try {
    const mongo = await getDatabaseHealth();
    const httpStatus = mongo.status === 'up' ? 200 : 503;

    return res.status(httpStatus).json({
      status: mongo.status === 'up' ? 'ok' : 'degraded',
      service: 'mongodb-ops-lab-api',
      mongo,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getHealth,
};
