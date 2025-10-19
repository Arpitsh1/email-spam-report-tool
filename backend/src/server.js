require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const tests = require('./models/Test');


const app = express();
app.use(bodyParser.json());
app.use(cors());


app.use('/api/tests', tests);


app.get('/ping', (req, res) => res.json({ ok: true }));


const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on ${port}`));