import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('returns 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// TODO: Write tests for the add endpoint
// ============================================================
const INVALID = {error: 'Invalid operands'}

describe('GET /api/v1/add', () => {
  it('returns the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '17', b: '26' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 43 });
  });
 
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-34', b: '12' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -22 });
  });
 
  it('returns 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/add').query({ a: '41' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });
 
    const missingA = await request.get('/api/v1/add').query({ b: '9' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
 
    const missingBoth = await request.get('/api/v1/add');
    expect(missingBoth.statusCode).toEqual(400);
    expect(missingBoth.body).toEqual({ error: 'Invalid operands' });
  });
 
  it('returns 400 if operands are not numbers', async () => {
    const invalidA = await request.get('/api/v1/add').query({ a: 'hi', b: '23' });
    expect(invalidA.statusCode).toEqual(400);
    expect(invalidA.body).toEqual({ error: 'Invalid operands' });
 
    const invalidB = await request.get('/api/v1/add').query({ a: '15', b: 'fart' });
    expect(invalidB.statusCode).toEqual(400);
    expect(invalidB.body).toEqual({ error: 'Invalid operands' });
  });
});
// ============================================================
// TODO: Write tests for the subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('returns the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '83', b: '29' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 54 });
  });
 
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-47', b: '16' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -63 });
  });
 
  it('returns 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/subtract').query({ a: '62' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });
 
    const missingA = await request.get('/api/v1/subtract').query({ b: '38' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
 
    const missingBoth = await request.get('/api/v1/subtract');
    expect(missingBoth.statusCode).toEqual(400);
    expect(missingBoth.body).toEqual({ error: 'Invalid operands' });
  });
 
  it('returns 400 if operands are not numbers', async () => {
    const invalidA = await request.get('/api/v1/subtract').query({ a: 'inshallah', b: '7' });
    expect(invalidA.statusCode).toEqual(400);
    expect(invalidA.body).toEqual({ error: 'Invalid operands' });
 
    const invalidB = await request.get('/api/v1/subtract').query({ a: '18', b: 'johnapple' });
    expect(invalidB.statusCode).toEqual(400);
    expect(invalidB.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('returns the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '6', b: '13' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 78 });
  });
 
  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-7', b: '11' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -77 });
  });
 
  it('returns 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/multiply').query({ a: '8' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });
 
    const missingA = await request.get('/api/v1/multiply').query({ b: '21' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
 
    const missingBoth = await request.get('/api/v1/multiply');
    expect(missingBoth.statusCode).toEqual(400);
    expect(missingBoth.body).toEqual({ error: 'Invalid operands' });
  });
 
  it('returns 400 if operands are not numbers', async () => {
    const invalidA = await request.get('/api/v1/multiply').query({ a: 'loadbearingcoconutpng', b: '5' });
    expect(invalidA.statusCode).toEqual(400);
    expect(invalidA.body).toEqual({ error: 'Invalid operands' });
 
    const invalidB = await request.get('/api/v1/multiply').query({ a: '32', b: 'sudo opsec' });
    expect(invalidB.statusCode).toEqual(400);
    expect(invalidB.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// TODO: Write tests for the divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  it('returns the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '84', b: '12' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 7 });
  });
 
  it('should handle negative numbers', async () => {
    const negativeA = await request.get('/api/v1/divide').query({ a: '-90', b: '15' });
    expect(negativeA.statusCode).toEqual(200);
    expect(negativeA.body).toEqual({ result: -6 });
 
    const negativeB = await request.get('/api/v1/divide').query({ a: '56', b: '-8' });
    expect(negativeB.statusCode).toEqual(200);
    expect(negativeB.body).toEqual({ result: -7 });
 
    const both = await request.get('/api/v1/divide').query({ a: '-48', b: '-6' });
    expect(both.statusCode).toEqual(200);
    expect(both.body).toEqual({ result: 8 });
  });
 
  it('returns 400 if operands are missing', async () => {
    const missingB = await request.get('/api/v1/divide').query({ a: '77' });
    expect(missingB.statusCode).toEqual(400);
    expect(missingB.body).toEqual({ error: 'Invalid operands' });
 
    const missingA = await request.get('/api/v1/divide').query({ b: '4' });
    expect(missingA.statusCode).toEqual(400);
    expect(missingA.body).toEqual({ error: 'Invalid operands' });
 
    const missingBoth = await request.get('/api/v1/divide');
    expect(missingBoth.statusCode).toEqual(400);
    expect(missingBoth.body).toEqual({ error: 'Invalid operands' });
  });
 
  it('returns 400 if operands are not numbers', async () => {
    const invalidA = await request.get('/api/v1/divide').query({ a: 'lorem', b: '3' });
    expect(invalidA.statusCode).toEqual(400);
    expect(invalidA.body).toEqual({ error: 'Invalid operands' });
 
    const invalidB = await request.get('/api/v1/divide').query({ a: '100', b: '1.2.3' });
    expect(invalidB.statusCode).toEqual(400);
    expect(invalidB.body).toEqual({ error: 'Invalid operands' });
  });
 
  it('returns 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '37', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});
