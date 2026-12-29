const request=require('supertest'),app=require('../server');
describe('PIXORA API',()=>{test('health endpoint responds',async()=>{const r=await request(app).get('/api/health');expect(r.statusCode).toBe(200);expect(r.body.app).toBe('PIXORA')});});
