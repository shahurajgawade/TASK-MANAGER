# Backend - Task Manager API

A simple Express.js REST API for task management. Provides endpoints to create, read, update, and delete tasks with in-memory storage.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

```bash
npm install
```

This will install the following dependencies:
- **express**: Web framework for Node.js
- **cors**: Middleware for handling Cross-Origin Resource Sharing
- **uuid**: Library for generating unique identifiers
- **nodemon**: Development tool for auto-restarting the server (dev dependency)

## Running the Server

### Production Mode
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## File Structure

```
BACKEND/
├── models/
│   └── task.js              # Task model with business logic
├── controllers/
│   └── taskController.js    # Request handlers
├── routes/
│   └── tasks.js             # Route definitions
├── server.js                # Express server setup
├── package.json             # Dependencies and scripts
└── node_modules/            # Installed packages
```

## API Endpoints

All endpoints are prefixed with `/tasks`

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | `/tasks` | Get all tasks | 200 |
| POST | `/tasks` | Create a new task | 201 |
| PATCH | `/tasks/:id` | Update task completion status | 200 |
| DELETE | `/tasks/:id` | Delete a task | 200 |

## Request/Response Examples

### GET /tasks - Fetch all tasks
```bash
curl http://localhost:5000/tasks
```

**Response (200):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    "title": "Review pull requests",
    "completed": true,
    "createdAt": "2024-01-14T15:45:00.000Z"
  }
]
```

---

### POST /tasks - Create a new task
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn TypeScript"}'
```

**Request Body:**
```json
{
  "title": "Learn TypeScript"
}
```

**Response (201):**
```json
{
  "id": "7c5b0e80-f4e9-42c5-9b1a-0e8d5c6a7b8c",
  "title": "Learn TypeScript",
  "completed": false,
  "createdAt": "2024-01-15T11:20:00.000Z"
}
```

---

### PATCH /tasks/:id - Update task

```bash
curl -X PATCH http://localhost:5000/tasks/7c5b0e80-f4e9-42c5-9b1a-0e8d5c6a7b8c \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Request Body:**
```json
{
  "completed": true
}
```

**Response (200):**
```json
{
  "id": "7c5b0e80-f4e9-42c5-9b1a-0e8d5c6a7b8c",
  "title": "Learn TypeScript",
  "completed": true,
  "createdAt": "2024-01-15T11:20:00.000Z"
}
```

---

### DELETE /tasks/:id - Delete a task

```bash
curl -X DELETE http://localhost:5000/tasks/7c5b0e80-f4e9-42c5-9b1a-0e8d5c6a7b8c
```

**Response (200):**
```json
{
  "message": "Task deleted successfully",
  "task": {
    "id": "7c5b0e80-f4e9-42c5-9b1a-0e8d5c6a7b8c",
    "title": "Learn TypeScript",
    "completed": true,
    "createdAt": "2024-01-15T11:20:00.000Z"
  }
}
```

## Error Responses

### 400 Bad Request - Missing or invalid data
```json
{
  "error": "Task title is required"
}
```

### 404 Not Found - Task doesn't exist
```json
{
  "error": "Task not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Validation Rules

The API implements the following validation rules:

**Title Validation:**
- Required field
- Must be a string
- Cannot be empty or whitespace-only
- Maximum 255 characters

**ID Validation:**
- Must be a valid UUID format
- Task with this ID must exist

**Completion Validation:**
- Must be a boolean value (true/false)

## Code Structure

### models/task.js
Contains the `TaskModel` class with static methods for data manipulation:
- `getAllTasks()` - Get all tasks sorted by creation date
- `getTaskById(id)` - Get a specific task
- `createTask(title)` - Create new task with validation
- `updateTask(id, completed)` - Update completion status
- `deleteTask(id)` - Delete a task
- `clearAllTasks()` - Clear all tasks (for testing)
- `seedTasks()` - Initialize with sample data (optional)

### controllers/taskController.js
Contains the `TaskController` class with static methods handling HTTP requests:
- `getAllTasks(req, res)` - GET /tasks
- `createTask(req, res)` - POST /tasks
- `updateTask(req, res)` - PATCH /tasks/:id
- `deleteTask(req, res)` - DELETE /tasks/:id

Each method includes proper error handling and validation.

### routes/tasks.js
Defines the Express routes and maps them to controller methods.

### server.js
Sets up the Express application with:
- CORS middleware for frontend communication
- JSON body parser
- Task routes
- Health check endpoint
- Error handling middleware
- 404 handler

## Data Model

```javascript
{
  id: string,           // UUID (auto-generated)
  title: string,        // Task description (max 255 chars)
  completed: boolean,   // Completion status (default: false)
  createdAt: string     // ISO 8601 timestamp (auto-generated)
}
```

## Environment Variables

Currently, the port is hardcoded to `5000`. To make it configurable, you can modify `server.js`:

```javascript
const PORT = process.env.PORT || 5000;
```

Then run:
```bash
PORT=3000 npm start
```

## Deployment Notes

### For Production:
1. **Add Database**: Replace in-memory storage (`models/task.js`) with a database connection
2. **Add Logging**: Implement proper logging for debugging
3. **Add Authentication**: Secure the API with JWT or API keys
4. **Add Rate Limiting**: Prevent abuse with express-rate-limit
5. **Use Environment Variables**: Load configuration from `.env` file
6. **Add Tests**: Write unit and integration tests

Example `.env` file:
```
PORT=5000
NODE_ENV=production
DB_URL=mongodb://your-mongodb-url
```

## Troubleshooting

### Port 5000 already in use
```bash
# Find and kill process using port 5000
netstat -tulpn | grep 5000  # Linux/Mac
netstat -ano | findstr 5000  # Windows

# Or change the port
# Edit server.js: const PORT = process.env.PORT || 3000;
PORT=3000 npm start
```

### CORS errors from frontend
- Ensure frontend URL is allowed in CORS configuration
- Check that frontend is making requests to the correct backend URL
- Verify both servers are running

### Nodemon not working
```bash
# Reinstall as dev dependency
npm install --save-dev nodemon
```

## Performance Considerations

- Current in-memory storage is suitable for up to thousands of tasks
- Array operations (map, filter) are O(n) complexity
- For better performance with large datasets, use a database with indexing

## Security Considerations

The current implementation is for demonstration purposes. For production:

1. **Input Sanitization**: Use libraries like `validator.js` to prevent injection attacks
2. **Authentication**: Add user authentication to prevent unauthorized access
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **HTTPS**: Use HTTPS in production (nginx/reverse proxy)
5. **CORS**: Restrict CORS to specific domains only

## Testing the API

### Using cURL
```bash
# Get all tasks
curl http://localhost:5000/tasks

# Create task
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task"}'

# Update task
curl -X PATCH http://localhost:5000/tasks/:id \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete task
curl -X DELETE http://localhost:5000/tasks/:id
```

### Using Postman
1. Import the API endpoints into Postman
2. Test each endpoint with different payloads
3. Verify response status codes
4. Check response data structure

## API Version

Current version: **1.0.0**

## License

Open source - Educational purposes

---

**Built with Express.js, Node.js, and UUID**
