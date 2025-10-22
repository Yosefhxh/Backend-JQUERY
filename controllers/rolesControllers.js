const roleModel = require('../models/rolesModel');

exports.getAllRoles = async (req, res) => {
  try {
    const roles = await roleModel.getAllRoles();
    res.json(roles);
  } catch (err) {
    console.error('Error in getAllRoles:', err);
    res.status(500).json({ error: 'Database error' });
  }
}

exports.getRole = async (req, res) => {
  try {
    const role = await roleModel.getRoleById(req.params.id);
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    console.error('Error in getRole:', err);
    res.status(500).json({ error: 'Database error' });
  }
}

exports.createRole = async (req, res) => {
  try {
    if (!req.body) return res.status(400).json({ error: 'Request body required' });
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });

    const created = await roleModel.createRole({ name, description });
    res.status(201).json(created);
  } catch (err) {
    console.error('Error in createRole:', err);
    res.status(500).json({ error: 'Database error' });
  }
}

exports.updateRole = async (req, res) => {
  try {
    if (!req.body) return res.status(400).json({ error: 'Request body required' });
    const { name, description } = req.body;
    const updated = await roleModel.updateRole(req.params.id, { name, description });
    if (!updated) return res.status(404).json({ error: 'Role not found' });
    res.json(updated);
  } catch (err) {
    console.error('Error in updateRole:', err);
    res.status(500).json({ error: 'Database error' });
  }
}

exports.deleteRole = async (req, res) => {
  try {
    const deleted = await roleModel.deleteRole(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Role not found' });
    res.json({ message: 'Role deleted', role: deleted });
  } catch (err) {
    console.error('Error in deleteRole:', err);
    res.status(500).json({ error: 'Database error' });
  }
}