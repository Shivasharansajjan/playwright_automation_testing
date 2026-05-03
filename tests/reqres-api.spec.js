import { test, expect } from '@playwright/test';

const BASE_URL = 'https://reqres.in/api/collections/notes/records';
const PROJECT_ID = '824';
const API_KEY = 'pro_1b1cf14081fecce73602f4f252be77fa8ab194a1e46d88df';
const TOKEN = 'pub_a000df3c8c41b02e32a8150f4b0cc970cf947ca7259ee293cab78452a279a0d3';

const HEADERS = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
  'Authorization': `Bearer ${TOKEN}`
};

test('API TEST-Create, Get, Update User', async ({ request }) => {
  // CREATE
  const createResponse = await request.post(`${BASE_URL}?project_id=${PROJECT_ID}`, {
    headers: HEADERS,
    data: {
      data: {
        title: 'Ragu cust1',
        body: 'Ragu data1'
      }
    }
  });

  expect(createResponse.status()).toBe(201);
  const createData = await createResponse.json();
  console.log('CREATE RESPONSE:', createData);

  const userId = createData.data.id;
  expect(userId).toBeTruthy();

  // GET
  const getResponse = await request.get(`${BASE_URL}/${userId}?project_id=${PROJECT_ID}`, {
    headers: HEADERS
  });

  expect(getResponse.status()).toBe(200);
  const getData = await getResponse.json();
  console.log('GET RESPONSE:', getData);

  expect(getData.data.data.title).toBe('Ragu cust1');
  expect(getData.data.data.body).toBe('Ragu data1');
  // UPDATE
  const updateResponse = await request.put(`${BASE_URL}/${userId}?project_id=${PROJECT_ID}`, {
    headers: HEADERS,
    data: {
      data: {
        title: 'Demo Test',
        body: 'Demo cust'
      }
    }
  });

  expect(updateResponse.status()).toBe(200);
  const updateData = await updateResponse.json();
  console.log('UPDATE RESPONSE:', updateData);

  expect(updateData.data.data.title).toBe('Demo Test');
  expect(updateData.data.data.body).toBe('Demo cust');
});