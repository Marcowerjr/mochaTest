const assert = require('assert');
const requestTime = require('../lib/request-time.js');

describe('requestTime middleware', function () {
    it('should add a timestamp `requestTime` prop to `req`', function () {
        const req = {};
        requestTime(req, null, () => {});
        console.log(req.requestTime);
        assert.ok(req.requestTime > 0);
    })
})