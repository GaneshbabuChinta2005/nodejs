const { v4: uuidv4 } = require('uuid');
const eventModel = require('../model/eventModel');
const registrationModel = require('../model/registrationModel');
const { validateEvent } = require('../utils/validation');

exports.createEvent = async (req, res) => {
  const eventData = { ...req.body, id: uuidv4() };
  if (!validateEvent(eventData)) {
    return res.status(400).json({ error: 'Invalid event data or capacity out of bounds.' });
  }
  try {
    await eventModel.createEvent(eventData);
    res.status(201).json({ event_id: eventData.id });
  } catch (err) {
    res.status(500).json({ error: 'Error creating event.' });
  }
};

exports.getEventDetails = async (req, res) => {
  const { eventId } = req.params;
  try {
    const event = await eventModel.getEventById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found.' });
    event.registered_users = await registrationModel.getRegisteredUsers(eventId);
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching event details.' });
  }
};

exports.listUpcomingEvents = async (req, res) => {
  try {
    const events = await eventModel.listUpcomingEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Error listing upcoming events.' });
  }
};

exports.getStats = async (req, res) => {
  const { eventId } = req.params;
  try {
    const event = await eventModel.getEventById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found.' });
    const total = await registrationModel.countRegistrations(eventId);
    const remaining = event.capacity - total;
    const percent = ((total / event.capacity) * 100).toFixed(2);
    res.json({
      total_registrations: total,
      remaining_capacity: remaining,
      percent_capacity_used: `${percent}%`,
    });
  } catch (err) {
    res.status(500).json({ error: 'Error getting event stats.' });
  }
};
