const AuditLog = require('../models/audit-log.model');

async function createAuditLog({ action, collectionName, documentId, payload }) {
  return AuditLog.create({
    action,
    collectionName,
    documentId: String(documentId),
    payload,
  });
}

module.exports = {
  createAuditLog,
};
