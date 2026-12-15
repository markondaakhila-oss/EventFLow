const Endpoint = require('../models/Endpoint');
const CapturedRequest = require('../models/CapturedRequest');

exports.catchRequest = async (req, res, next) => {
  try {
    const endpoint = await Endpoint.findOne({ slug: req.params.slug });
    if (!endpoint) return res.status(404).json({ error: 'Unknown webhook URL' });

    // Turn whatever body arrived into text
    let body = '';
    if (typeof req.body === 'string') body = req.body;
    else if (req.body && Object.keys(req.body).length > 0) body = JSON.stringify(req.body, null, 2);

    await CapturedRequest.create({
      endpointId: endpoint._id,
      method: req.method,
      headers: req.headers,
      query: req.query,
      body,
      contentType: req.headers['content-type'] || '',
      ip: req.ip,
    });

    res.status(200).json({ received: true });
  } catch (err) {
    next(err);
  }
};