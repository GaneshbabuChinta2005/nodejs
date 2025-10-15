const pool = require('../db');

async function createEvent(event) {
  const { id, title, date_time, location, capacity } = event;
  await pool.query(
    'INSERT INTO events (id, title, date_time, location, capacity) VALUES ($1, $2, $3, $4, $5)',
    [id, title, date_time, location, capacity]
  );
}

async function getEventById(eventId) {
  const res = await pool.query('SELECT * FROM events WHERE id = $1', [eventId]);
  return res.rows[0];
}

async function listUpcomingEvents() {
  const res = await pool.query(
    'SELECT * FROM events WHERE date_time > NOW() ORDER BY date_time ASC, location ASC'
  );
  return res.rows;
}

module.exports = { createEvent, getEventById, listUpcomingEvents };
