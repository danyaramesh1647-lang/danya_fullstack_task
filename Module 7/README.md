# Task Management System API

A REST API for managing tasks, built with Node.js, Express.js and MongoDB (Mongoose). Users can create, view, update, delete, search, filter and sort tasks, and get a summary of task counts.

**Live API:** https://task-management-api-sn18.onrender.com

> The API runs on Render's free tier, so the first request after a period of inactivity can take about 50 seconds.

## Features

- Create, view all, view one, update and delete tasks (full CRUD)
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date or due date
- Task summary: total, pending, in-progress and completed counts
- Input validation with Mongoose schema rules
- Centralised error handling middleware with proper HTTP status codes
- Data stored in MongoDB Atlas and kept after server restarts

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas with Mongoose
- dotenv, Nodemon
- Postman (API testing)
- Git and GitHub, Render (deployment)

## Folder Structure

```
milestone project 3/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/errorMiddleware.js
├── postman/
├── screenshots/
├── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup (Run Locally)

1. Clone the repository:
   ```
   git clone https://github.com/danyaramesh1647-lang/milestone-projects.git
   cd "milestone-projects/milestone project 3"
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file (see below).
4. Start the server:
   ```
   npm run dev
   ```
   The server runs at `http://localhost:5000`.

## Environment Variables

Create a `.env` file in the project folder (a template is in `.env.example`):

| Variable | Description |
|---|---|
| `PORT` | Port the server runs on (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |

Never commit your `.env` file. It is excluded in `.gitignore`.

## Task Schema

| Field | Type | Details |
|---|---|---|
| `_id` | ObjectId | Auto-generated |
| `title` | String | Required |
| `description` | String | Optional |
| `status` | String | `Pending` (default), `In Progress`, `Completed` |
| `priority` | String | `Low`, `Medium` (default), `High` |
| `dueDate` | Date | Optional |
| `createdAt` | Date | Auto-generated |
| `updatedAt` | Date | Auto-updated |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task summary counts |

### Query Parameters for `GET /api/tasks`

| Parameter | Example | Purpose |
|---|---|---|
| `status` | `?status=Pending` | Filter by status |
| `priority` | `?priority=High` | Filter by priority |
| `search` | `?search=assignment` | Search by title (case-insensitive) |
| `sortBy` | `?sortBy=dueDate` | Sort by `createdAt` or `dueDate` |
| `order` | `?order=asc` | `asc` or `desc` (default `desc`) |

Filters can be combined, for example `/api/tasks?status=Pending&priority=High&sortBy=dueDate&order=asc`.

### Sample Request Body

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

### HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Task created |
| 400 | Invalid input or invalid ID |
| 404 | Task or route not found |
| 500 | Internal server error |

## Screenshots

### Successful Operations

![Create task](screenshots/01-create-task.png)
![Get all tasks](screenshots/02-get-all-tasks.png)
![Update task](screenshots/03-update-task.png)
![Delete task](screenshots/04-delete-task.png)
![Filter, search and sort](screenshots/05-filter-search-sort.png)

### Error Responses

![Validation error](screenshots/06-error-validation.png)
![Invalid ID and not found](screenshots/07-error-invalid-id.png)

## Postman Collection

The exported collection is in the `postman/` folder. Import it into Postman to test all endpoints.

## Deployment

- API hosted on **Render** (root directory: `milestone project 3`)
- Database hosted on **MongoDB Atlas**
- Environment variables are set in the Render dashboard

## AI Usage Note

AI assistants (ChatGPT and Claude) helped with step-by-step guidance, code structure, debugging, Postman testing and deployment setup. I tested every endpoint myself in Postman and can explain the code.

## Author

Danya Ramesh · [GitHub](https://github.com/danyaramesh1647-lang)