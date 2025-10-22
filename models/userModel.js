const pool = require('../db');

exports.getAllUsers = async () => {
  const res = await pool.query('SELECT first_name, last_name, gender, id_rol FROM users ORDER BY id ASC');
  return res.rows || [];
}

exports.getUserById = async (id) => {
  const res = await pool.query('SELECT first_name, last_name, gender, id_rol FROM users WHERE id = $1', [id]);
  return res.rows[0] || null;
}

exports.createUser = async ({ first_name, last_name, email, gender, password, id_rol }) => {
  const res = await pool.query(
    'INSERT INTO users (first_name, last_name, email, gender, password, id_rol) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [first_name, last_name, email, gender, password, id_rol]
  );
  return res.rows[0];
}

exports.updateUser = async (id, { first_name, last_name, email, gender, password, id_rol }) => {
  const res = await pool.query(
    `UPDATE users
     SET first_name  = COALESCE($2, first_name),
         last_name = COALESCE($3, last_name),
         email = COALESCE($4, email),
         gender = COALESCE($5, gender),
         password = COALESCE($6, password),
         id_rol = COALESCE($7, id_rol)
     WHERE id = $1
     RETURNING *`,
    [id, first_name, last_name, email, gender, password, id_rol]
  );
  return res.rows[0] || null;
}

exports.deleteUser = async (id) => {
  const res = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
  return res.rows[0] || null;
}

