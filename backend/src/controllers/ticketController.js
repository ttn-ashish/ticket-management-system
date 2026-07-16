const ticketService = require('../services/ticketService');
const commentService = require('../services/commentService');

const createTicket = async (req, res) => {
  const ticket = await ticketService.createTicket(req.body);
  const populated = await ticketService.getTicketById(ticket._id);
  res.status(201).json({ success: true, data: populated });
};

const listTickets = async (req, res) => {
  const tickets = await ticketService.listTickets(req.query);
  res.json({ success: true, data: tickets });
};

const getTicket = async (req, res) => {
  const ticket = await ticketService.getTicketById(req.params.id);
  const comments = await commentService.getCommentsByTicketId(req.params.id);
  res.json({ success: true, data: { ...ticket.toObject(), comments } });
};

const updateTicket = async (req, res) => {
  const ticket = await ticketService.updateTicket(req.params.id, req.body);
  res.json({ success: true, data: ticket });
};

const updateStatus = async (req, res) => {
  const ticket = await ticketService.updateStatus(req.params.id, req.body);
  res.json({ success: true, data: ticket });
};

const getHistory = async (req, res) => {
  const history = await ticketService.getTicketHistory(req.params.id);
  res.json({ success: true, data: history });
};

module.exports = {
  createTicket,
  listTickets,
  getTicket,
  updateTicket,
  updateStatus,
  getHistory,
};
