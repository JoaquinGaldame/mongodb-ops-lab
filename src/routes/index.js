const express = require('express');
const { getHealth } = require('../controllers/health.controller');
const { createMessage, listMessages } = require('../controllers/messages.controller');
const { createReservation, listReservations } = require('../controllers/reservations.controller');
const { createNotification, listNotifications } = require('../controllers/notifications.controller');
const { validateRequiredFields, validateIsoDate } = require('../middleware/validate-body');

const router = express.Router();

router.get('/health', getHealth);
router.post('/messages', validateRequiredFields(['title', 'body', 'author']), createMessage);
router.get('/messages', listMessages);
router.post(
  '/reservations',
  validateRequiredFields(['customerName', 'resource', 'reservationDate']),
  validateIsoDate('reservationDate'),
  createReservation
);
router.get('/reservations', listReservations);
router.post(
  '/notifications',
  validateRequiredFields(['channel', 'recipient', 'message']),
  createNotification
);
router.get('/notifications', listNotifications);

module.exports = router;
