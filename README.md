
# Incident Tracker Mini App

A full-stack web application for creating, browsing, and managing production incidents.

## Features

- Create incidents with validation
- Fetch incidents with server-side pagination
- Search, filter, and sort incidents
- View incident details and update status
- Pre-seeded database with ~200 incident records

## Tech Stack

- **Backend**: Node.js, Express, Prisma ORM, SQLite
- **Frontend**: React 18, Vite, React Router 6, Axios

## Project Structure

```
/backend
  /src
    /controllers    - Business logic
    /routes         - API route handlers
    /db             - Database connection & seeding
  server.js         - Express app entry point
  package.json
  /prisma           - Database schema

/frontend
  /src
    /components     - Reusable UI components
    /pages          - Page components
    /services       - API service calls
    /hooks          - Custom hooks
  App.jsx           - Main app with routing
  package.json
  vite.config.js
```

## Setup & Run Instructions

### Prerequisites

- Node.js (v18+)
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Initialize the database and seed data:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

   The backend will run on http://localhost:3001

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on http://localhost:5173

## API Overview

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/incidents` | Create a new incident |
| GET | `/api/incidents` | Get all incidents with pagination, filtering, sorting |
| GET | `/api/incidents/:id` | Get a single incident by ID |
| PATCH | `/api/incidents/:id` | Update an incident |
| GET | `/api/services` | Get unique services for filter dropdown |

### Query Parameters for GET /api/incidents

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| search | string | - | Search in title, service, summary |
| service | string | - | Filter by service |
| severity | string | - | Filter by severity (SEV1-SEV4) |
| status | string | - | Filter by status (OPEN/MITIGATED/RESOLVED) |
| sortBy | string | createdAt | Sort field (createdAt, updatedAt, title, severity, service, status) |
| sortOrder | string | desc | Sort order (asc, desc) |

### Example Request

```
GET /api/incidents?page=1&limit=10&severity=SEV1&sortBy=createdAt&sortOrder=desc
```

### Response Format

```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Service unavailable",
      "service": "Auth Service",
      "severity": "SEV1",
      "status": "OPEN",
      "owner": "John Smith",
      "summary": "Multiple users reported unable to access the service.",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T12:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 200,
    "totalPages": 20
  }
}
```

## Incident Data Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Primary key (auto-generated) |
| title | String | Yes | Incident title |
| service | String | Yes | Affected service |
| severity | Enum | Yes | SEV1, SEV2, SEV3, SEV4 |
| status | Enum | Yes | OPEN, MITIGATED, RESOLVED |
| owner | String | No | Incident owner |
| summary | Text | No | Incident description |
| createdAt | DateTime | Yes | Creation timestamp |
| updatedAt | DateTime | Yes | Last update timestamp |

## Design Decisions & Tradeoffs

1. **SQLite over PostgreSQL**: Used SQLite for simplicity and ease of setup. In production, this would be replaced with PostgreSQL.

2. **Server-side pagination**: Implemented server-side pagination to handle large datasets efficiently and demonstrate proper API design.

3. **Prisma ORM**: Used Prisma for type-safe database queries and easy migrations. Provides excellent developer experience.

4. **Debounced search**: Implemented debounced search on the frontend to reduce API calls while providing responsive UX.

5. **Component organization**: Separated pages, components, services, and hooks for maintainability.

## Improvements with More Time

1. **Authentication**: Add user authentication and authorization
2. **Real-time updates**: Implement WebSocket for real-time incident status updates
3. **Advanced filtering**: Add date range filters and multi-select filters
4. **Audit trail**: Track all changes to incidents with history
5. **Export functionality**: Add CSV/Excel export for incidents
6. **Better error handling**: Add global error boundaries and toast notifications
7. **Testing**: Add unit tests and integration tests
8. **Accessibility**: Improve ARIA labels and keyboard navigation


