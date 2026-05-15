const databaseName = process.env.MONGO_DATABASE || 'ops_lab';
const appDb = db.getSiblingDB(databaseName);

appDb.messages.insertMany([
  {
    title: 'Ops lab ready',
    body: 'MongoDB initialization completed successfully.',
    author: 'bootstrap',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

appDb.reservations.insertMany([
  {
    customerName: 'Grace Hopper',
    resource: 'backup-lab',
    reservationDate: new Date(),
    notes: 'Seed reservation for restore drill',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

appDb.notifications.insertMany([
  {
    channel: 'email',
    recipient: 'dba@example.com',
    message: 'Seed data loaded into ops_lab.',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

appDb.audit_logs.insertMany([
  {
    action: 'seed',
    collectionName: 'system',
    documentId: 'mongo-init',
    payload: { source: 'docker-entrypoint-initdb.d' },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

print(`Seed data inserted into "${databaseName}"`);
