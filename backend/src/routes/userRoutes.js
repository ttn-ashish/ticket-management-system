const { Router } = require('express');
const userController = require('../controllers/userController');
const asyncHandler = require('../middleware/asyncHandler');

const router = Router();

router.get('/', asyncHandler(userController.listUsers));

module.exports = router;
