const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

test('getAll to show all product', async () => {
  const response = await request(app).get('/products');

  const passed = response.statusCode === 200 && Array.isArray(response.body);

  console.log(
    'juan@email.com - getAll to show all product - ' +
    response.statusCode +
    ' - ' +
    (passed ? 'PASSED' : 'FAILED')
  );

  expect(response.statusCode).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});

afterAll(async () => {
  await mongoose.connection.close();
});