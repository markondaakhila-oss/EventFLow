const router = require('express').Router();
const c = require('../controllers/endpointController');
const validateObjectId = require('../middleware/validateObjectId');

router.post('/endpoints', c.createEndpoint);
router.get('/endpoints', c.listEndpoints);
router.get('/endpoints/:id', validateObjectId, c.getEndpoint);
router.delete('/endpoints/:id', validateObjectId, c.deleteEndpoint);
router.get('/endpoints/:id/requests', validateObjectId, c.listRequests);
router.delete('/requests/:id', validateObjectId, c.deleteRequest);

module.exports = router;