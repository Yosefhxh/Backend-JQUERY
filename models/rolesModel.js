const pool = require('../db');

exports.getAllRoles = async () => {
  try {
    const res = await pool.query('SELECT id, name, description FROM roles ORDER BY id ASC');
    return res.rows || [];
  } catch (err) {
    console.error('DB error in getAllRoles:', err.message || err);
    throw err;
  }
}

exports.getRoleById = async (id) => {
  try {
    const res = await pool.query('SELECT id, name, description FROM roles WHERE id = $1', [id]);
    return res.rows[0] || null;
  } catch (err) {
    console.error('DB error in getRoleById:', err.message || err);
    throw err;
  }
}

exports.createRole = async ({ name, description }) => {
  try {
    const res = await pool.query(
      'INSERT INTO roles (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    return res.rows[0];
  } catch (err) {
    console.error('DB error in createRole:', err.message || err);
    throw err;
  }
}

exports.updateRole = async (id, { name, description }) => {
  try {
    const res = await pool.query(
      `UPDATE roles
       SET name = COALESCE($2, name),
           description = COALESCE($3, description)
       WHERE id = $1
       RETURNING *`,
      [id, name, description]
    );
    return res.rows[0] || null;
  } catch (err) {
    console.error('DB error in updateRole:', err.message || err);
    throw err;
  }
}

exports.deleteRole = async (id) => {
  try {
    const res = await pool.query('DELETE FROM roles WHERE id = $1 RETURNING *', [id]);
    return res.rows[0] || null;
  } catch (err) {
    console.error('DB error in deleteRole:', err.message || err);
    throw err;
  }
}

