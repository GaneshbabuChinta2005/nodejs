const express = require('express');
const eventController = require('../controllers/eventController');
const registrationController = require('../controllers/registrationController');
const router = express.Router();

router.post('/events', eventController.createEvent);
router.get('/events/upcoming', eventController.listUpcomingEvents);
router.get('/events/:eventId', eventController.getEventDetails);
router.get('/events/:eventId/stats', eventController.getStats);

router.post('/events/register', registrationController.registerForEvent);
router.post('/events/cancel', registrationController.cancelRegistration);

module.exports = router;
