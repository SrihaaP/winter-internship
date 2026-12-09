process.env.JWT_SECRET = process.env.JWT_SECRET || 'jest-test-secret';

jest.mock('../models/Task', () => ({
    find: jest.fn(),
    create: jest.fn(),
    findOne: jest.fn(),
    findOneAndUpdate: jest.fn(),
    findOneAndDelete: jest.fn()
}));

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const Task = require('../models/Task');

const createToken = () => {
    return jwt.sign(
        { id: 'test-user-123', role: 'user' },
        process.env.JWT_SECRET
    );
};

describe('Task API Tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should return tasks for an authenticated user', async () => {
        Task.find.mockResolvedValue([]);

        const response = await request(app)
            .get('/tasks/getTask')
            .set('Cookie', `token=${createToken()}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.data).toEqual([]);
        expect(Task.find).toHaveBeenCalledWith({
            user: 'test-user-123'
        });
    });

    test('should create a task for an authenticated user', async () => {
        const taskData = {
            title: 'Jest Testing Task',
            description: 'Testing task creation',
            status: 'pending',
            priority: 'medium',
            user: 'test-user-123'
        };

        Task.create.mockResolvedValue(taskData);

        const response = await request(app)
            .post('/tasks/create')
            .set('Cookie', `token=${createToken()}`)
            .send({
                title: 'Jest Testing Task',
                description: 'Testing task creation',
                status: 'pending',
                priority: 'medium'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.msg).toBe('task created');
        expect(Task.create).toHaveBeenCalledWith({
            title: 'Jest Testing Task',
            description: 'Testing task creation',
            status: 'pending',
            priority: 'medium',
            imageUrl: undefined,
            user: 'test-user-123'
        });
    });

    test('should get a task by ID', async () => {
        const taskData = {
            _id: 'task123',
            title: 'Test Task',
            user: 'test-user-123'
        };

        Task.findOne.mockResolvedValue(taskData);

        const response = await request(app)
            .get('/tasks/getTask/task123')
            .set('Cookie', `token=${createToken()}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.data.title).toBe('Test Task');
    });

    test('should return 404 when task does not exist', async () => {
        Task.findOne.mockResolvedValue(null);

        const response = await request(app)
            .get('/tasks/getTask/task123')
            .set('Cookie', `token=${createToken()}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.msg).toBe('no task matching id');
    });

    test('should update an existing task', async () => {
        Task.findOneAndUpdate.mockResolvedValue({
            _id: 'task123',
            title: 'Updated Task',
            user: 'test-user-123'
        });

        const response = await request(app)
            .put('/tasks/updateTask/task123')
            .set('Cookie', `token=${createToken()}`)
            .send({ title: 'Updated Task' });

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('Task updated successfully');
        expect(response.body.data.title).toBe('Updated Task');
    });

    test('should delete an existing task', async () => {
        Task.findOneAndDelete.mockResolvedValue({
            _id: 'task123',
            title: 'Deleted Task',
            user: 'test-user-123'
        });

        const response = await request(app)
            .delete('/tasks/deleteTask/task123')
            .set('Cookie', `token=${createToken()}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe('Task deleted successfully');
    });
});
