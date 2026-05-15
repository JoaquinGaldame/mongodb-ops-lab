const { mongoose } = require('../config/database');

const auditLogSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true,
      trim: true,
    },
    collectionName: {
      type: String,
      required: true,
      trim: true,
    },
    documentId: {
      type: String,
      required: true,
      trim: true,
    },
    payload: {
      type: Object,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'audit_logs',
  }
);

module.exports = mongoose.model('AuditLog', auditLogSchema);
