# Task Manager Application

A full-stack task management application built with React (TypeScript) on the frontend and Node.js/Express on the backend. Users can create, view, update, and delete tasks with a clean and intuitive interface.

## Project Structure

```
TASK-MANAGER/
├── BACKEND/
│   ├── models/
│   │   └── task.js           # Task data model with in-memory storage
│   ├── controllers/
│   │   └── taskController.js # Business logic for task operations
│   ├── routes/
│   │   └── tasks.js          # API routes definition
│   ├── server.js             # Express server setup
│   ├── package.json          # Backend dependencies
│   └── node_modules/
├── FRONTEND/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.tsx  # Form to add new tasks
│   │   │   ├── TaskList.tsx  # List of all tasks
│   │   │   └── TaskItem.tsx  # Individual task component
│   │   ├── api.ts            # API client functions
│   │   ├── App.tsx           # Main app component
│   │   ├── App.css           # Application styling
│   │   └── main.tsx          # Entry point
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.ts        # Vite build configuration
│   ├── tsconfig.json         # TypeScript configuration
│   └── index.html            # HTML template
└── README.md                 # This file
```

## Features

✅ **Core Features**
- Create new tasks with validation
- View all tasks in a clean list
- Mark tasks as completed/incomplete
- Delete tasks with confirmation
- Display task creation timestamps
- Show progress (completed/total tasks)
- Loading states and error handling
- Empty state message

✅ **Technical Highlights**
- Type-safe frontend with TypeScript and React
- RESTful API with Express.js
- In-memory storage (no database required)
- CORS enabled for frontend-backend communication
- Comprehensive input validation
- Error messages for user feedback
- Responsive design for mobile and desktop

## Requirements

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)

## Installation & Setup

### 1. Install Backend Dependencies

```bash
cd BACKEND
npm install
```

### 2. Install Frontend Dependencies

```bash
cd FRONTEND
npm install
```

## Running the Application

### Terminal 1: Start the Backend Server

```bash
cd BACKEND
npm start
```

Expected output:
```
Task Manager API running on http://localhost:5000
```

### Terminal 2: Start the Frontend Development Server

```bash
cd FRONTEND
npm run dev
```

Expected output:
```
Local:   http://localhost:5173/
```

Open your browser to `http://localhost:5173/` to access the application.

## API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### GET /tasks
Retrieve all tasks
- **Response**: Array of Task objects
- **Status**: 200

```bash
curl http://localhost:5000/tasks
```

**Response:**
```json
[
  {
    "id": "uuid-here",
    "title": "Learn React",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

#### POST /tasks
Create a new task
- **Request Body**: `{ "title": "Task title" }`
- **Response**: Created Task object
- **Status**: 201

```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express"}'
```

**Request:**
```json
{
  "title": "Learn Express"
}
```

**Response:**
```json
{
  "id": "new-uuid",
  "title": "Learn Express",
  "completed": false,
  "createdAt": "2024-01-15T10:35:00.000Z"
}
```

---

#### PATCH /tasks/:id
Update task completion status
- **URL Parameter**: `id` - Task ID
- **Request Body**: `{ "completed": boolean }`
- **Response**: Updated Task object
- **Status**: 200

```bash
curl -X PATCH http://localhost:5000/tasks/uuid-here \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Request:**
```json
{
  "completed": true
}
```

**Response:**
```json
{
  "id": "uuid-here",
  "title": "Learn React",
  "completed": true,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

#### DELETE /tasks/:id
Delete a task
- **URL Parameter**: `id` - Task ID
- **Response**: Success message with deleted task
- **Status**: 200

```bash
curl -X DELETE http://localhost:5000/tasks/uuid-here
```

**Response:**
```json
{
  "message": "Task deleted successfully",
  "task": {
    "id": "uuid-here",
    "title": "Learn React",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Error Response Format

**400 Bad Request**
```json
{
  "error": "Task title is required"
}
```

**404 Not Found**
```json
{
  "error": "Task not found"
}
```

**500 Internal Server Error**
```json
{
  "error": "Internal server error"
}
```

## Task Data Model

```typescript
interface Task {
  id: string;              // UUID
  title: string;           // Task description (max 255 chars)
  completed: boolean;      // Completion status
  createdAt: string;       # ISO 8601 timestamp
}
```

## Validation Rules

### Task Title
- ✅ Required
- ✅ Must be a string
- ✅ Cannot be empty or whitespace only
- ✅ Maximum 255 characters

### Task ID
- ✅ Must be a valid UUID
- ✅ Must exist in the system

### Completion Status
- ✅ Must be a boolean value

## Frontend Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Component Structure

**App.tsx**
- Main component managing application state
- Handles task fetching and lifecycle
- Displays loading, error, and success states

**TaskForm.tsx**
- Controlled form input with validation
- Error handling for invalid input
- Loading state during submission

**TaskList.tsx**
- Maps tasks to TaskItem components
- Passes shared state to children

**TaskItem.tsx**
- Individual task display
- Toggle completion on click
- Delete with confirmation
- Formatted date display

## Backend Development

### Server Setup

The Express server is configured with:
- CORS enabled for frontend communication
- JSON body parsing middleware
- Health check endpoint at `/`
- Error handling middleware
- 404 handler for unknown routes

### Data Storage

Tasks are stored in-memory as an array. Data persists during the server session but is cleared when the server restarts. This is suitable for demonstration and testing purposes.

### Validation Logic

All inputs are validated on the backend before processing:
- Empty titles are rejected
- Non-string titles are rejected
- Task IDs are verified to exist
- Completion status is validated to be boolean

## Assumptions & Trade-offs

### Assumptions
1. **No Database Required**: Used in-memory storage for simplicity and quick setup
2. **UUID Generation**: Using `uuid` npm package for unique task IDs
3. **CORS Enabled**: Frontend and backend run on different ports (localhost:5173 and localhost:5000)
4. **Synchronous API**: Frontend assumes REST API calls complete without queuing
5. **No Authentication**: Application has no user authentication or permissions

### Trade-offs
1. **In-Memory Storage**: Data is lost when the server restarts. Can be replaced with a database for persistence.
2. **No Real-time Sync**: Frontend must refresh to see updates from other clients (if applicable)
3. **Simple Error Handling**: Errors are returned as JSON with basic messages
4. **No Caching**: Every GET request fetches fresh data from the server
5. **Minimal Validation**: Only essential input validation is performed

## Possible Enhancements (Bonus Features)

These features can be implemented without changing the core architecture:

1. **Filter Tasks**
   - Add filter buttons for completed/incomplete tasks
   - Store filter state locally

2. **Edit Tasks**
   - Allow editing task titles
   - Add PUT endpoint to backend

3. **Persist Data**
   - Replace in-memory storage with file-based storage
   - Or integrate with a database like MongoDB or PostgreSQL

4. **Add Tests**
   - Unit tests for components using Vitest
   - Integration tests for API endpoints
   - E2E tests using Cypress or Selenium

5. **Docker Setup**
   - Create Dockerfile for backend
   - Create Dockerfile for frontend
   - Add docker-compose.yml for orchestration

6. **Additional Features**
   - Task categories/tags
   - Due dates and reminders
   - Task priority levels
   - Search functionality
   - Dark mode toggle

## Troubleshooting

### "Failed to load tasks"
- **Cause**: Backend is not running
- **Solution**: Make sure backend is started with `npm start` in the BACKEND folder

### "Task not found"
- **Cause**: Invalid task ID or task already deleted
- **Solution**: Refresh the page to get the current task list

### "Cannot reach localhost:5000"
- **Cause**: Port 5000 is already in use
- **Solution**: Change the port in `BACKEND/server.js` and update frontend API_URL

### CORS errors in browser console
- **Cause**: Backend CORS not configured correctly
- **Solution**: Ensure `cors()` middleware is enabled in server.js

### TypeScript compilation errors
- **Cause**: Using files with wrong extensions (`.jsx` instead of `.tsx`)
- **Solution**: Ensure all React files in frontend use `.tsx` extension

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Notes

- Current implementation is suitable for hundreds of tasks
- In-memory storage keeps operations fast
- Frontend uses efficient React rendering with proper keys

## License

This project is open source and available for educational purposes.

## Contact & Support

For questions or issues, please refer to the component documentation in the code comments.

---

**Built with ❤️ using React, Express, and TypeScript**
