const express = require('express');
const cors = require('cors');
const endpointRoutes = require('./routes/endpointRoutes');
const { catchRequest } = require('./controllers/hookController');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());

// 1. The catcher: accepts ANY method and ANY body type, max 1 MB
app.all(
  '/hook/:slug',
  express.json({ limit: '1mb' }),
  express.urlencoded({ extended: true, limit: '1mb' }),
  express.text({ type: '*/*', limit: '1mb' }),
  catchRequest
);

// 2. The normal API used by the React website
app.use('/api', express.json({ limit: '100kb' }), endpointRoutes);

// 3. Anything else is an error
app.use(notFound);
app.use(errorHandler);

module.exports = app;