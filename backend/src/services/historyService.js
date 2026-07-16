const TicketHistory = require('../models/TicketHistory');

const recordChange = async ({ ticketId, field, oldValue, newValue, changedBy }) => {
  if (String(oldValue) === String(newValue)) return null;

  return TicketHistory.create({
    ticketId,
    field,
    oldValue,
    newValue,
    changedBy,
  });
};

const recordChanges = async (ticketId, changes, changedBy) => {
  const entries = [];
  for (const [field, { oldValue, newValue }] of Object.entries(changes)) {
    if (String(oldValue) === String(newValue)) continue;
    entries.push(
      TicketHistory.create({ ticketId, field, oldValue, newValue, changedBy })
    );
  }
  return Promise.all(entries);
};

const getHistoryByTicketId = async (ticketId) => {
  return TicketHistory.find({ ticketId })
    .populate('changedBy', 'name email role')
    .sort({ changedAt: -1 });
};

module.exports = { recordChange, recordChanges, getHistoryByTicketId };
