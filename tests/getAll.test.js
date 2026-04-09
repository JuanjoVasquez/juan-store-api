// This script uses Jest and Supertest to make sure our GetAll endpoint is pulling data correctly.
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

// Checking if GET /products returns all products
test('getAll to show all product', async () => {
  const response = await request(app).get('/products');

// Checking the data we received to ensure everything looks correct.
  const passed = response.statusCode === 200 && Array.isArray(response.body);

  console.log(
    'juan@email.com - getAll to show all product - ' +
    response.statusCode +
    ' - ' +
    (passed ? 'PASSED' : 'FAILED')  // Custom log output
  );

// Validating the results to make sure the test officially passes.
  expect(response.statusCode).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});

// Close MongoDB connection after tests finish
afterAll(async () => {
  await mongoose.connection.close();
});