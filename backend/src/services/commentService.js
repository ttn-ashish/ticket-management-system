const Comment = require('../models/Comment');
const Ticket = require('../models/Ticket');
const { createError } = require('../utils/errors');
const { getUserById } = require('./userService');

const addComment = async (ticketId, { message, createdBy }) => {
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) {
    throw createError('Ticket not found', 404);
  }

  const creator = await getUserById(createdBy);
  if (!creator) {
    throw createError('Invalid createdBy user', 400);
  }

  const comment = await Comment.create({ ticketId, message, createdBy });
  return Comment.findById(comment._id).populate('createdBy', 'name email role');
};

const getCommentsByTicketId = async (ticketId) => {
  return Comment.find({ ticketId })
    .populate('createdBy', 'name email role')
    .sort({ createdAt: -1 });
};

module.exports = { addComment, getCommentsByTicketId };
