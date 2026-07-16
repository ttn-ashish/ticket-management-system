const Ticket = require('../models/Ticket');
const { createError } = require('../utils/errors');
const { isValidTransition } = require('../constants/transitions');
const { recordChange, recordChanges, getHistoryByTicketId } = require('./historyService');
const { getUserById } = require('./userService');

const CLOSED_STATUS = 'Closed';

const populateOptions = [
  { path: 'assignedTo', select: 'name email role' },
  { path: 'createdBy', select: 'name email role' },
];

const assertNotClosed = (ticket) => {
  if (ticket.status === CLOSED_STATUS) {
    throw createError('Closed tickets cannot be modified', 400);
  }
};

const getTicketById = async (id) => {
  const ticket = await Ticket.findById(id).populate(populateOptions);
  if (!ticket) {
    throw createError('Ticket not found', 404);
  }
  return ticket;
};

const createTicket = async ({ title, description, priority, assignedTo, createdBy }) => {
  const creator = await getUserById(createdBy);
  if (!creator) {
    throw createError('Invalid createdBy user', 400);
  }

  if (assignedTo) {
    const assignee = await getUserById(assignedTo);
    if (!assignee) {
      throw createError('Invalid assignedTo user', 400);
    }
  }

  return Ticket.create({ title, description, priority, assignedTo, createdBy });
};

const listTickets = async ({ search, status }) => {
  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (search) {
    filter.$text = { $search: search };
  }

  return Ticket.find(filter)
    .populate(populateOptions)
    .sort({ updatedAt: -1 });
};

const updateTicket = async (id, { title, description, priority, assignedTo, changedBy }) => {
  const ticket = await Ticket.findById(id);
  if (!ticket) {
    throw createError('Ticket not found', 404);
  }

  assertNotClosed(ticket);

  const changer = await getUserById(changedBy);
  if (!changer) {
    throw createError('Invalid changedBy user', 400);
  }

  if (assignedTo) {
    const assignee = await getUserById(assignedTo);
    if (!assignee) {
      throw createError('Invalid assignedTo user', 400);
    }
  }

  const changes = {};
  const fields = { title, description, priority, assignedTo };

  for (const [field, value] of Object.entries(fields)) {
    if (value !== undefined) {
      const oldValue = ticket[field];
      ticket[field] = value;
      changes[field] = { oldValue, newValue: value };
    }
  }

  await ticket.save();
  await recordChanges(ticket._id, changes, changedBy);

  return Ticket.findById(id).populate(populateOptions);
};

const updateStatus = async (id, { status, changedBy }) => {
  const ticket = await Ticket.findById(id);
  if (!ticket) {
    throw createError('Ticket not found', 404);
  }

  assertNotClosed(ticket);

  if (!isValidTransition(ticket.status, status)) {
    throw createError(
      `Invalid status transition from "${ticket.status}" to "${status}"`,
      400
    );
  }

  const changer = await getUserById(changedBy);
  if (!changer) {
    throw createError('Invalid changedBy user', 400);
  }

  const oldStatus = ticket.status;
  ticket.status = status;
  await ticket.save();

  await recordChange({
    ticketId: ticket._id,
    field: 'status',
    oldValue: oldStatus,
    newValue: status,
    changedBy,
  });

  return Ticket.findById(id).populate(populateOptions);
};

const getTicketHistory = async (ticketId) => {
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) {
    throw createError('Ticket not found', 404);
  }
  return getHistoryByTicketId(ticketId);
};

module.exports = {
  createTicket,
  listTickets,
  getTicketById,
  updateTicket,
  updateStatus,
  getTicketHistory,
};
