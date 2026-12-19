# TaskNest — Student Productivity & Task Management

TaskNest is a MERN stack application designed to help students organize assignments, manage deadlines, and track their productivity through a simple dashboard.

## Features

- Create tasks with titles, descriptions, deadlines, and priorities.
- Edit and delete existing tasks.
- Track task status: Pending, In Progress, and Completed.
- Search tasks by title.
- Filter tasks by status.
- View dashboard statistics.
- Store tasks persistently using MongoDB.

## Tech Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Tools:** Git, GitHub, VS Code, Code0

## Project Structure

```text
TaskNest/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sampreeth2005/TaskNest.git
cd TaskNest
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| POST | `/` | Create a task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

Health check: `GET /api/health`

## Validation & Error Handling

- Task title is required.
- Priority and status are restricted to predefined values.
- Invalid MongoDB task IDs are rejected.
- Missing tasks return a not-found response.
- API errors return appropriate HTTP status codes.

## Code0 Usage

- **Architecture review:** Used Code0 to inspect the project structure and review the recommended component organization. Independently verified the existing application entry point and file structure.

*Additional development activities will be documented after they are completed and independently verified.*

## Future Improvements

- User authentication and individual student accounts.
- Task categories and advanced filtering.
- Improved dashboard visualizations.
- Deployment and live demo.

## Author

**Bhogela Chetan Sai Sampreeth**

- GitHub: https://github.com/sampreeth2005
- Project Repository: https://github.com/sampreeth2005/TaskNest
