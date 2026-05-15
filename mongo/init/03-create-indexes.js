const databaseName = process.env.MONGO_DATABASE || 'ops_lab';
const appDb = db.getSiblingDB(databaseName);

appDb.messages.createIndex({ createdAt: -1 });
appDb.messages.createIndex({ author: 1 });
appDb.reservations.createIndex({ reservationDate: 1 });
appDb.reservations.createIndex({ customerName: 1, resource: 1 });
appDb.notifications.createIndex({ channel: 1, createdAt: -1 });
appDb.audit_logs.createIndex({ collectionName: 1, createdAt: -1 });
appDb.audit_logs.createIndex({ action: 1, documentId: 1 });

print(`Indexes created for "${databaseName}"`);
