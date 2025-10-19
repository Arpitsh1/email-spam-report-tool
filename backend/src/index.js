require('dotenv').config();
const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const { connectDB } = require('./config/db');
const testsRoute = require('./routes/tests');
const reportsRoute = require('./routes/reports');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// routes
app.use('/api/tests', testsRoute);
app.use('/api/reports', reportsRoute);

// serve frontend build
const buildDir = path.resolve(__dirname, '..', process.env.FRONTEND_BUILD_DIR || 'frontend/dist');
app.use(express.static(buildDir));
app.get('*', (req, res) => {
  res.sendFile(path.join(buildDir, 'index.html'));
});

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`Server listening on ${port}`));
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
})();
