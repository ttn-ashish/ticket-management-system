const TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

const isValidTransition = (currentStatus, newStatus) => {
  const allowed = TRANSITIONS[currentStatus] || [];
  return allowed.includes(newStatus);
};

module.exports = { TRANSITIONS, isValidTransition };
