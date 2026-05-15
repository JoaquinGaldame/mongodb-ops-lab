const Reservation = require('../models/reservation.model');
const { createAuditLog } = require('../services/audit-log.service');

async function createReservation(req, res, next) {
  try {
    const reservation = await Reservation.create(req.body);

    await createAuditLog({
      action: 'create',
      collectionName: 'reservations',
      documentId: reservation._id,
      payload: req.body,
    });

    return res.status(201).json(reservation);
  } catch (error) {
    return next(error);
  }
}

async function listReservations(_req, res, next) {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    return res.json(reservations);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createReservation,
  listReservations,
};
