var request = require('supertest');
var app = require('./server');

describe('Express routes', function () {

  describe('GET /', function () {
    it('should return 200 status code', function (done) {
      request(app)
        .get('/')
        .expect(200, done);
    });

    it('should return HTML content', function (done) {
      request(app)
        .get('/')
        .expect('Content-Type', /html/)
        .expect(200, done);
    });
  });

  describe('GET /ui/style.css', function () {
    it('should return 200 status code', function (done) {
      request(app)
        .get('/ui/style.css')
        .expect(200, done);
    });

    it('should return CSS content', function (done) {
      request(app)
        .get('/ui/style.css')
        .expect('Content-Type', /css/)
        .expect(200, done);
    });
  });

  describe('GET /ui/madi.png', function () {
    it('should return 200 status code', function (done) {
      request(app)
        .get('/ui/madi.png')
        .expect(200, done);
    });

    it('should return an image', function (done) {
      request(app)
        .get('/ui/madi.png')
        .expect('Content-Type', /image\/png/)
        .expect(200, done);
    });
  });

  describe('Undefined routes', function () {
    it('should return 404 for non-existent routes', function (done) {
      request(app)
        .get('/non-existent-route')
        .expect(404, done);
    });
  });

});
