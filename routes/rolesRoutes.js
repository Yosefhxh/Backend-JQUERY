const express = require('express');
const router = express.Router();
const roles = require('../controllers/rolesControllers');

router.get('/', roles.getAllRoles);
router.get('/:id', roles.getRole);
router.post('/', roles.createRole);
router.put('/:id', roles.updateRole);
router.delete('/:id', roles.deleteRole);

module.exports = router;