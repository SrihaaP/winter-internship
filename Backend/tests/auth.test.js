process.env.JWT_SECRET = process.env.JWT_SECRET || 'jest-test-secret';

jest.mock('../models/User', () => ({
    findOne: jest.fn(),
    create: jest.fn()
}));

const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../app');
const User = require('../models/User');

describe('Authentication API Tests', () => {
    let hashedPassword;

    beforeAll(async () => {
        hashedPassword = await bcrypt.hash('Test@123', 10);
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should register a new user successfully', async () => {
        User.findOne.mockResolvedValue(null);
        User.create.mockResolvedValue({
            _id: 'user123',
            name: 'Test User',
            email: 'test@example.com',
            role: 'user'
        });

        const response = await request(app)
            .post('/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'Test@123'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.msg).toBe('User registered successfully');
        expect(User.create).toHaveBeenCalled();
    });

    test('should reject registration with an existing email', async () => {
        User.findOne.mockResolvedValue({
            email: 'test@example.com'
        });

        const response = await request(app)
            .post('/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'Test@123'
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.msg).toBe('email already exist');
        expect(User.create).not.toHaveBeenCalled();
    });

    test('should login with valid credentials and set HttpOnly cookie', async () => {
        User.findOne.mockResolvedValue({
            _id: 'user123',
            name: 'Test User',
            email: 'test@example.com',
            password: hashedPassword,
            role: 'user'
        });

        const response = await request(app)
            .post('/auth/login')
            .send({
                email: 'test@example.com',
                password: 'Test@123'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('Login Successful');

        const cookies = response.headers['set-cookie'];
        expect(cookies).toBeDefined();
        expect(cookies.join(';')).toContain('HttpOnly');
        expect(cookies.join(';')).toContain('token=');
    });

    test('should logout and clear authentication cookie', async () => {
        const response = await request(app)
            .post('/auth/logout');

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('Logout Successful');

        const cookies = response.headers['set-cookie'];
        expect(cookies).toBeDefined();
        expect(cookies.join(';')).toContain('token=;');
    });
});
