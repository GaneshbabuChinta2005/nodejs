const pool = require('../db');

async function registerUserForEvent(userId, eventId) {
  await pool.query(
    'INSERT INTO registrations (user_id, event_id) VALUES ($1, $2)',
    [userId, eventId]
  );
}

async function isUserRegistered(userId, eventId) {
  const res = await pool.query(
    'SELECT * FROM registrations WHERE user_id = $1 AND event_id = $2',
    [userId, eventId]
  );
  return res.rowCount > 0;
}

async function cancelRegistration(userId, eventId) {
  await pool.query(
    'DELETE FROM registrations WHERE user_id = $1 AND event_id = $2',
    [userId, eventId]
  );
}

async function countRegistrations(eventId) {
  const res = await pool.query(
    'SELECT COUNT(*) FROM registrations WHERE event_id = $1',
    [eventId]
  );
  return parseInt(res.rows[0].count, 10);
}

async function getRegisteredUsers(eventId) {
  const res = await pool.query(
    `SELECT u.id, u.name, u.email 
     FROM registrations r
     JOIN users u ON r.user_id = u.id
     WHERE r.event_id = $1`,
     [eventId]
  );
  return res.rows;
}

module.exports = {
  registerUserForEvent,
  isUserRegistered,
  cancelRegistration,
  countRegistrations,
  getRegisteredUsers,
};
