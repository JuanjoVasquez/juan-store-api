const request = require('supertest');

test('getAll from Mayada store', async () => {
  const response = await request('https://mayada-store-api-2.onrender.com')
    .get('/products');

  const passed = response.statusCode === 200 && Array.isArray(response.body);

  console.log(
    'mayada@email.com - getAll to show all product - ' +
    response.statusCode +
    ' - ' +
    (passed ? 'PASSED' : 'FAILED')
  );

  expect(response.statusCode).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});