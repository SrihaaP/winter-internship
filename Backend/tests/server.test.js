const request = require('supertest');
const app = require('../app');

describe('Backend API Health Tests', () => {
    test('GET / should return API working message', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Get API working');
    });

    test('GET /api should return API working message', async () => {
        const response = await request(app).get('/api');

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Get API working');
    });
});

describe('JWT Authentication Tests', () => {
    test('should reject request without token', async () => {
        const response = await request(app).get('/tasks/getTask');

        expect(response.statusCode).toBe(400);
        expect(response.body.msg).toBe('please login');
    });

    test('should reject request with invalid token', async () => {
        const response = await request(app)
            .get('/tasks/getTask')
            .set('Cookie', 'token=invalid-token');

        expect(response.statusCode).toBe(400);
        expect(response.body.msg).toBe('Invalid token');
    });
});
