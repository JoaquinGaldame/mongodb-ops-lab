const databaseName = process.env.MONGO_DATABASE || 'ops_lab';
const appUser = process.env.MONGO_APP_USER || 'app_user';
const appPassword = process.env.MONGO_APP_PASSWORD || 'change_me_app';
const backupUser = process.env.MONGO_BACKUP_USER || 'backup_user';
const backupPassword = process.env.MONGO_BACKUP_PASSWORD || 'change_me_backup';
const readOnlyUser = process.env.MONGO_READONLY_USER || 'readonly_user';
const readOnlyPassword = process.env.MONGO_READONLY_PASSWORD || 'change_me_readonly';

const appDb = db.getSiblingDB(databaseName);
const adminDb = db.getSiblingDB('admin');

appDb.createUser({
  user: appUser,
  pwd: appPassword,
  roles: [
    {
      role: 'readWrite',
      db: databaseName,
    },
  ],
});

adminDb.createUser({
  user: backupUser,
  pwd: backupPassword,
  roles: [
    { role: 'backup', db: 'admin' },
    { role: 'restore', db: 'admin' },
    { role: 'readAnyDatabase', db: 'admin' },
    { role: 'readWrite', db: databaseName },
  ],
});

appDb.createUser({
  user: readOnlyUser,
  pwd: readOnlyPassword,
  roles: [
    {
      role: 'read',
      db: databaseName,
    },
  ],
});

print(`Created users for database "${databaseName}"`);
