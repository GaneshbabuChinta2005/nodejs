function validateEvent(event) {
  if (!event.title || !event.date_time || !event.location || !event.capacity) return false;
  const capacity = parseInt(event.capacity, 10);
  return capacity > 0 && capacity <= 1000;
}

module.exports = { validateEvent };
