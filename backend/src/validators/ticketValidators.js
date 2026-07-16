const { body, param, query } = require('express-validator');
const { PRIORITIES } = require('../constants/priorities');
const { STATUSES } = require('../constants/statuses');

const objectId = (field) =>
  body(field).isMongoId().withMessage(`Invalid ${field}`);

const createTicketRules = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('priority').isIn(PRIORITIES).withMessage('Invalid priority'),
  body('assignedTo').optional({ values: 'null' }).isMongoId().withMessage('Invalid assignedTo'),
  objectId('createdBy'),
];

const updateTicketRules = [
  param('id').isMongoId().withMessage('Invalid ticket ID'),
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
  body('priority').optional().isIn(PRIORITIES).withMessage('Invalid priority'),
  body('assignedTo').optional({ values: 'null' }).isMongoId().withMessage('Invalid assignedTo'),
  objectId('changedBy'),
];

const updateStatusRules = [
  param('id').isMongoId().withMessage('Invalid ticket ID'),
  body('status').isIn(STATUSES).withMessage('Invalid status'),
  objectId('changedBy'),
];

const listTicketsRules = [
  query('status').optional().isIn(STATUSES).withMessage('Invalid status filter'),
  query('search').optional().isString().trim(),
];

const ticketIdParam = [param('id').isMongoId().withMessage('Invalid ticket ID')];

const addCommentRules = [
  param('id').isMongoId().withMessage('Invalid ticket ID'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  objectId('createdBy'),
];

module.exports = {
  createTicketRules,
  updateTicketRules,
  updateStatusRules,
  listTicketsRules,
  ticketIdParam,
  addCommentRules,
};
