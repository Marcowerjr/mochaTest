const assert = require('assert');
const app = require('../app.js');
const request = require('supertest');

describe('GET /unix-timestamp', function () {
    it('should respond with JSON object containing unix timestamp',
        function (done) {
            request(app).get('/unix-timestamp')
                // .expect(200).end((err, res) => {
                //     if (err) {
                //         return done(err);
                //     }

                //     assert.ok(res.body.timestamp < 1e10);
                //     done();
                // });
                .expect(200)
                .then(res => {
                    console.log(res.body.timestamp);
                    assert.ok(res.body.timestamp < 1e10);
                    done();
                })
        });
});