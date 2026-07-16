const { Router } = require('express');
const ticketRoutes = require('./ticketRoutes');
const userRoutes = require('./userRoutes');

const router = Router();

router.use('/users', userRoutes);
router.use('/tickets', ticketRoutes);

module.exports = router;
