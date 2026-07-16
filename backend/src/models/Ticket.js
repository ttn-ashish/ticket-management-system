const mongoose = require('mongoose');
const { PRIORITIES } = require('../constants/priorities');
const { STATUSES, DEFAULT_STATUS } = require('../constants/statuses');

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    priority: { type: String, required: true, enum: PRIORITIES },
    status: { type: String, required: true, enum: STATUSES, default: DEFAULT_STATUS },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

ticketSchema.index({ status: 1 });
ticketSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Ticket', ticketSchema);
