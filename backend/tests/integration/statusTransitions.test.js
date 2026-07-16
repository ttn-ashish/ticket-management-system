const request = require('supertest');
const app = require('../../src/app');
const { seedUsers } = require('../fixtures/seedData');

let agent;
let admin;

beforeEach(async () => {
  const users = await seedUsers();
  agent = users[0];
  admin = users[1];
});

const createTicket = async () => {
  const res = await request(app).post('/api/tickets').send({
    title: 'Status test ticket',
    description: 'Testing transitions',
    priority: 'Medium',
    createdBy: admin._id.toString(),
  });
  return res.body.data._id;
};

describe('Status Transitions API', () => {
  it('Open -> In Progress', async () => {
    const ticketId = await createTicket();

    const res = await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'In Progress', changedBy: admin._id.toString() });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('In Progress');
  });

  it('In Progress -> Resolved -> Closed', async () => {
    const ticketId = await createTicket();

    await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'In Progress', changedBy: admin._id.toString() });

    await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Resolved', changedBy: admin._id.toString() });

    const res = await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Closed', changedBy: admin._id.toString() });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('Closed');
  });

  it('Open -> Cancelled', async () => {
    const ticketId = await createTicket();

    const res = await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Cancelled', changedBy: admin._id.toString() });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('Cancelled');
  });

  it('rejects invalid transition Open -> Resolved', async () => {
    const ticketId = await createTicket();

    const res = await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Resolved', changedBy: admin._id.toString() });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/invalid status transition/i);
  });

  it('rejects status change on closed ticket', async () => {
    const ticketId = await createTicket();

    await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'In Progress', changedBy: admin._id.toString() });

    await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Resolved', changedBy: admin._id.toString() });

    await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Closed', changedBy: admin._id.toString() });

    const res = await request(app)
      .patch(`/api/tickets/${ticketId}/status`)
      .send({ status: 'Open', changedBy: admin._id.toString() });

    expect(res.status).toBe(400);
  });
});
