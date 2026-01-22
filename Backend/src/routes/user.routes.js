const express = require('express');
const UserController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { requireAdmin } = require('../middlewares/role.middleware');

const router = express.Router();

router.post(
    '/',
    authMiddleware,
    requireAdmin,
    UserController.createUser
);

router.get(
    '/',
    authMiddleware,
    requireAdmin,
    UserController.listEmployees
);

router.patch(
    '/:id/status',
    authMiddleware,
    requireAdmin,
    UserController.updateStatus
);


module.exports = router;
