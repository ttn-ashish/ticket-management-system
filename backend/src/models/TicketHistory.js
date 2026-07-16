const mongoose = require('mongoose');

const ticketHistorySchema = new mongoose.Schema(
  {
    ticketId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
    field: { type: String, required: true, trim: true },
    oldValue: { type: mongoose.Schema.Types.Mixed },
    newValue: { type: mongoose.Schema.Types.Mixed },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: { createdAt: 'changedAt', updatedAt: false } }
);

ticketHistorySchema.index({ ticketId: 1, changedAt: -1 });

module.exports = mongoose.model('TicketHistory', ticketHistorySchema);
