# nodejs
=======
# Event Management API

This is a Node.js API for managing events and user registrations, built with Express and PostgreSQL.

## Features

- Create events with title, date/time, location, and capacity
- List upcoming events
- Get event details including registered users
- Register users for events
- Cancel registrations
- Get event statistics (registrations, remaining capacity, percentage used)

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Database Setup

1. Create a PostgreSQL database named `eventdb`
2. Run the schema file to create tables:
   ```bash
   psql -U youruser -d eventdb -f schema.sql
   ```

## Environment Variables

Create a `.env` file in the root directory:

```
DATABASE_URL=postgres://youruser:yourpassword@localhost:5432/eventdb
PORT=3000
```

## Running the Application

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

## API Endpoints

### Events

- `POST /api/events` - Create a new event
- `GET /api/events/upcoming` - List upcoming events
- `GET /api/events/:eventId` - Get event details
- `GET /api/events/:eventId/stats` - Get event statistics

### Registrations

- `POST /api/events/register` - Register for an event
- `POST /api/events/cancel` - Cancel registration

## Testing

Use tools like Postman or curl to test the endpoints. Example request:

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Sample Event",
    "date_time": "2024-12-31T10:00:00Z",
    "location": "Conference Room A",
    "capacity": 100
  }'
=======
# nodejs
assigement
>>>>>>> dd382d7c9afe060d88a0e881db24d3ce0e7d8794
