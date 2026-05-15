const { validateEnv, env } = require('../config/env');
const { connectToDatabase, mongoose } = require('../config/database');
const Message = require('../models/message.model');
const Reservation = require('../models/reservation.model');
const Notification = require('../models/notification.model');
const AuditLog = require('../models/audit-log.model');

async function run() {
  validateEnv();
  await connectToDatabase(env.mongoUri);

  await Message.insertMany([
    { title: 'Welcome', body: 'MongoDB Ops Lab initialized', author: 'system' },
  ]);

  await Reservation.insertMany([
    {
      customerName: 'Ada Lovelace',
      resource: 'linux-vm-01',
      reservationDate: new Date(),
      notes: 'Initial lab booking',
    },
  ]);

  await Notification.insertMany([
    {
      channel: 'email',
      recipient: 'ops@example.com',
      message: 'Seed completed',
    },
  ]);

  await AuditLog.insertMany([
    {
      action: 'seed',
      collectionName: 'system',
      documentId: 'seed-script',
      payload: { at: new Date().toISOString() },
    },
  ]);

  console.log('[seed] Sample data inserted');
  await mongoose.connection.close();
}

run().catch(async (error) => {
  console.error('[seed] Failed:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});
