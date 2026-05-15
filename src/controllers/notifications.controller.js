const Notification = require('../models/notification.model');
const { createAuditLog } = require('../services/audit-log.service');

async function createNotification(req, res, next) {
  try {
    const notification = await Notification.create(req.body);

    await createAuditLog({
      action: 'create',
      collectionName: 'notifications',
      documentId: notification._id,
      payload: req.body,
    });

    return res.status(201).json(notification);
  } catch (error) {
    return next(error);
  }
}

async function listNotifications(_req, res, next) {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    return res.json(notifications);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createNotification,
  listNotifications,
};
