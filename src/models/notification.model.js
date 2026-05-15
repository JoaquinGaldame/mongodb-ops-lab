const { mongoose } = require('../config/database');

const notificationSchema = new mongoose.Schema(
  {
    channel: {
      type: String,
      required: true,
      trim: true,
      enum: ['email', 'sms', 'push', 'webhook'],
    },
    recipient: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: 'notifications',
  }
);

module.exports = mongoose.model('Notification', notificationSchema);
