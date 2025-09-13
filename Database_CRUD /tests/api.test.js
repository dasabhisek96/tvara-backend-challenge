const request = require('supertest');
const app = require('../src/app');

describe('Interview Tests API', () => {
  describe('Health Check', () => {
    test('GET /api/interview-tests/health should return 200', async () => {
      const response = await request(app)
        .get('/api/interview-tests/health')
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        message: 'Interview Tests API is healthy',
        timestamp: expect.any(String)
      });
    });
  });

  describe('Root Endpoint', () => {
    test('GET / should return API information', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Interview Tests CRUD API');
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('Validation', () => {
    test('POST /api/interview-tests with invalid data should return 400', async () => {
      const invalidData = {
        name: 'Test',
        field_1: '{invalid json}',
        field_2: 'not a number',
        field_3: 'not a boolean'
      };

      const response = await request(app)
        .post('/api/interview-tests')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Validation failed');
      expect(response.body).toHaveProperty('details');
      expect(Array.isArray(response.body.details)).toBe(true);
    });

    test('GET /api/interview-tests with invalid query params should return 400', async () => {
      const response = await request(app)
        .get('/api/interview-tests?page=0&limit=101')
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Validation failed');
    });
  });

  describe('404 Handling', () => {
    test('GET /nonexistent-route should return 404', async () => {
      const response = await request(app)
        .get('/nonexistent-route')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Route not found');
    });
  });
});
