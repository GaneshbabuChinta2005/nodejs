const pool = require('../db');

async function createUser(user) {
  const { id, name, email } = user;
  await pool.query(
    'INSERT INTO users (id, name, email) VALUES ($1, $2, $3)',
    [id, name, email]
  );
}

async function getUserById(userId) {
  const res = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
  return res.rows[0];
}

module.exports = { createUser, getUserById };
