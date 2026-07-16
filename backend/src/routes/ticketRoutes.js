const { Router } = require('express');
const ticketController = require('../controllers/ticketController');
const commentController = require('../controllers/commentController');
const asyncHandler = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const {
  createTicketRules,
  updateTicketRules,
  updateStatusRules,
  listTicketsRules,
  ticketIdParam,
  addCommentRules,
} = require('../validators/ticketValidators');

const router = Router();

router.get('/', listTicketsRules, validate, asyncHandler(ticketController.listTickets));
router.post('/', createTicketRules, validate, asyncHandler(ticketController.createTicket));
router.get('/:id', ticketIdParam, validate, asyncHandler(ticketController.getTicket));
router.put('/:id', updateTicketRules, validate, asyncHandler(ticketController.updateTicket));
router.patch('/:id/status', updateStatusRules, validate, asyncHandler(ticketController.updateStatus));
router.get('/:id/history', ticketIdParam, validate, asyncHandler(ticketController.getHistory));
router.post('/:id/comments', addCommentRules, validate, asyncHandler(commentController.addComment));

module.exports = router;
