const request = require('supertest');

test('getAll from Monther store', async () => {
  const response = await request('https://monther-store-api-production.up.railway.app')
    .get('/products');

  const passed = response.statusCode === 200 && Array.isArray(response.body);

  console.log(
    'monther@email.com - getAll - ' +
    response.statusCode +
    ' - ' +
    (passed ? 'PASSED' : 'FAILED')
  );

  expect(response.statusCode).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});