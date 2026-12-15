const crypto = require('crypto');
const Endpoint = require('../models/Endpoint');
const CapturedRequest = require('../models/CapturedRequest');

// Wrapper so errors in async functions reach the error handler
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

exports.createEndpoint = wrap(async (req, res) => {
  const name = req.body?.name?.trim();
  if (!name) return res.status(400).json({ error: 'Name is required' });
  if (name.length > 60) return res.status(400).json({ error: 'Name must be 60 characters or fewer' });

  const slug = crypto.randomBytes(6).toString('hex'); // e.g. "a1b2c3d4e5f6"
  const endpoint = await Endpoint.create({ name, slug });
  res.status(201).json(endpoint);
});

exports.listEndpoints = wrap(async (req, res) => {
  const endpoints = await Endpoint.find().sort({ createdAt: -1 });
  res.json(endpoints);
});

exports.getEndpoint = wrap(async (req, res) => {
  const endpoint = await Endpoint.findById(req.params.id);
  if (!endpoint) return res.status(404).json({ error: 'Endpoint not found' });
  res.json(endpoint);
});

exports.deleteEndpoint = wrap(async (req, res) => {
  const endpoint = await Endpoint.findByIdAndDelete(req.params.id);
  if (!endpoint) return res.status(404).json({ error: 'Endpoint not found' });
  await CapturedRequest.deleteMany({ endpointId: endpoint._id }); // clean up its requests too
  res.json({ message: 'Endpoint deleted' });
});

exports.listRequests = wrap(async (req, res) => {
  const endpoint = await Endpoint.findById(req.params.id);
  if (!endpoint) return res.status(404).json({ error: 'Endpoint not found' });
  const requests = await CapturedRequest.find({ endpointId: endpoint._id })
    .sort({ createdAt: -1 })
    .limit(100);
  res.json(requests);
});

exports.deleteRequest = wrap(async (req, res) => {
  const request = await CapturedRequest.findByIdAndDelete(req.params.id);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  res.json({ message: 'Request deleted' });
});