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

describe('Comments & Users API', () => {
  let ticketId;

  beforeEach(async () => {
    const created = await request(app).post('/api/tickets').send({
      title: 'Comment test',
      description: 'Testing comments',
      priority: 'Low',
      createdBy: admin._id.toString(),
    });
    ticketId = created.body.data._id;
  });

  describe('POST /api/tickets/:id/comments', () => {
    it('adds a comment', async () => {
      const res = await request(app)
        .post(`/api/tickets/${ticketId}/comments`)
        .send({
          message: 'Looking into this',
          createdBy: agent._id.toString(),
        });

      expect(res.status).toBe(201);
      expect(res.body.data.message).toBe('Looking into this');
    });

    it('rejects empty message', async () => {
      const res = await request(app)
        .post(`/api/tickets/${ticketId}/comments`)
        .send({ message: '', createdBy: agent._id.toString() });

      expect(res.status).toBe(400);
    });

    it('returns 404 for missing ticket', async () => {
      const res = await request(app)
        .post(`/api/tickets/${'507f1f77bcf86cd799439011'}/comments`)
        .send({ message: 'Hi', createdBy: agent._id.toString() });

      expect(res.status).toBe(404);
    });
  });

  describe('GET /api/users', () => {
    it('lists seeded users', async () => {
      const res = await request(app).get('/api/users');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(3);
      expect(res.body.data[0]).toHaveProperty('name');
    });
  });
});
