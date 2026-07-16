const request = require('supertest');
const app = require('../../src/app');
const { seedUsers } = require('../fixtures/seedData');

let users;
let agent;
let admin;

beforeEach(async () => {
  users = await seedUsers();
  agent = users[0];
  admin = users[1];
});

const createTicketPayload = (overrides = {}) => ({
  title: 'Login issue',
  description: 'Cannot log in to the system',
  priority: 'High',
  assignedTo: agent._id.toString(),
  createdBy: admin._id.toString(),
  ...overrides,
});

describe('Tickets API', () => {
  describe('POST /api/tickets', () => {
    it('creates a ticket', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload());

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Login issue');
      expect(res.body.data.status).toBe('Open');
    });

    it('rejects empty title', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload({ title: '' }));

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('rejects invalid priority', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload({ priority: 'Urgent' }));

      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/tickets', () => {
    it('lists tickets', async () => {
      await request(app).post('/api/tickets').send(createTicketPayload());

      const res = await request(app).get('/api/tickets');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(1);
    });

    it('filters by status', async () => {
      await request(app).post('/api/tickets').send(createTicketPayload());

      const res = await request(app).get('/api/tickets?status=Open');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].status).toBe('Open');
    });

    it('searches by keyword', async () => {
      await request(app).post('/api/tickets').send(createTicketPayload());
      await request(app)
        .post('/api/tickets')
        .send(createTicketPayload({ title: 'Password reset' }));

      const res = await request(app).get('/api/tickets?search=login');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].title).toBe('Login issue');
    });
  });

  describe('GET /api/tickets/:id', () => {
    it('returns ticket details with comments', async () => {
      const created = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload());

      const ticketId = created.body.data._id;

      const res = await request(app).get(`/api/tickets/${ticketId}`);

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe('Login issue');
      expect(res.body.data.comments).toEqual([]);
    });

    it('returns 404 for missing ticket', async () => {
      const res = await request(app).get(
        `/api/tickets/${'507f1f77bcf86cd799439011'}`
      );

      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/tickets/:id', () => {
    it('updates ticket fields and records history', async () => {
      const created = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload());

      const ticketId = created.body.data._id;

      const res = await request(app)
        .put(`/api/tickets/${ticketId}`)
        .send({
          title: 'Updated title',
          changedBy: admin._id.toString(),
        });

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe('Updated title');

      const history = await request(app).get(`/api/tickets/${ticketId}/history`);
      expect(history.body.data.some((h) => h.field === 'title')).toBe(true);
    });

    it('rejects update on closed ticket', async () => {
      const created = await request(app)
        .post('/api/tickets')
        .send(createTicketPayload());

      const ticketId = created.body.data._id;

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
        .put(`/api/tickets/${ticketId}`)
        .send({ title: 'Nope', changedBy: admin._id.toString() });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/closed/i);
    });
  });
});
