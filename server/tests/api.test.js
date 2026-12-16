
const request = require('supertest');
const mongoose = require('mongoose');
const os = require('os');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = require('../src/app');
const Endpoint = require('../src/models/Endpoint');
const CapturedRequest = require('../src/models/CapturedRequest');

let mongo;

const createdEndpointIds = [];

beforeAll(async () => {
  // Start an in-memory MongoDB server
  mongo = await MongoMemoryServer.create();

  // Connect Mongoose to the local test database
  await mongoose.connect(mongo.getUri(), {
    runtimeAdapters: { os }
  });
}, 60000);

afterAll(async () => {
  if (createdEndpointIds.length > 0) {
    await CapturedRequest.deleteMany({
      endpointId: { $in: createdEndpointIds }
    });

    await Endpoint.deleteMany({
      _id: { $in: createdEndpointIds }
    });
  }

  await mongoose.disconnect();

  if (mongo) {
    await mongo.stop();
  }
}, 60000);

describe('Endpoints API', () => {

  test('rejects an empty name', async () => {
    const res = await request(app)
      .post('/api/endpoints')
      .send({ name: '' });

    expect(res.status).toBe(400);
  });

  test('creates an endpoint, captures a request, and lists it', async () => {
    const created = await request(app)
      .post('/api/endpoints')
      .send({ name: 'Jest Test Endpoint' });

    expect(created.status).toBe(201);

    createdEndpointIds.push(created.body._id);

    const hook = await request(app)
      .post(`/hook/${created.body.slug}`)
      .send({ hello: 'world' });

    expect(hook.status).toBe(200);

    const list = await request(app)
      .get(`/api/endpoints/${created.body._id}/requests`);

    expect(list.body).toHaveLength(1);
    expect(list.body[0].method).toBe('POST');
    expect(list.body[0].body).toContain('hello');
  });

  test('returns 404 for an unknown slug', async () => {
    const res = await request(app)
      .post('/hook/doesnotexist')
      .send({});

    expect(res.status).toBe(404);
  });

  test('returns 400 for an invalid ID', async () => {
    const res = await request(app)
      .get('/api/endpoints/abc');

    expect(res.status).toBe(400);
  });

});
