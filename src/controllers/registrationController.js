const eventModel = require('../model/eventModel');
const userModel = require('../model/userModel');
const registrationModel = require('../model/registrationModel');

exports.registerForEvent = async (req, res) => {
  const { userId, eventId } = req.body;
  try {
    const event = await eventModel.getEventById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found.' });
    if (new Date(event.date_time) <= new Date()) {
      return res.status(400).json({ error: 'Cannot register for past event.' });
    }
    const count = await registrationModel.countRegistrations(eventId);
    if (count >= event.capacity) {
      return res.status(400).json({ error: 'Event is full.' });
    }
    const registered = await registrationModel.isUserRegistered(userId, eventId);
    if (registered) {
      return res.status(400).json({ error: 'User already registered for this event.' });
    }
    await registrationModel.registerUserForEvent(userId, eventId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error registering for event.' });
  }
};

exports.cancelRegistration = async (req, res) => {
  const { userId, eventId } = req.body;
  try {
    const registered = await registrationModel.isUserRegistered(userId, eventId);
    if (!registered) {
      return res.status(400).json({ error: 'User not registered for event.' });
    }
    await registrationModel.cancelRegistration(userId, eventId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error cancelling registration.' });
  }
};
