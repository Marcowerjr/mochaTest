const express = require('express');
const app = express();
const requestTime = require('./lib/request-time.js');

app.use(requestTime);

app.get('/unix-timestamp', (req, res) => {
    res.json({
        timestamp: Math.floor(req.requestTime / 1000)
    })
})

if (require.main === module) {
    app.listen(3000, () => {
        console.log('PUERTO 3000');
    })
}

module.exports = app;