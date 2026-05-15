const Message = require('../models/message.model');
const { createAuditLog } = require('../services/audit-log.service');

async function createMessage(req, res, next) {
  try {
    const message = await Message.create(req.body);

    await createAuditLog({
      action: 'create',
      collectionName: 'messages',
      documentId: message._id,
      payload: req.body,
    });

    return res.status(201).json(message);
  } catch (error) {
    return next(error);
  }
}

async function listMessages(_req, res, next) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createMessage,
  listMessages,
};
