# TaskNest — Student Productivity & Task Management

TaskNest is a MERN stack application designed to help students organize assignments, manage deadlines, and track their productivity through a simple dashboard.

## Live Demo

- **Live Application:** https://task-nest-blue.vercel.app
- **Backend API:** https://tasknest-api-oo2h.onrender.com
- **GitHub Repository:** https://github.com/sampreeth2005/TaskNest

## Features

- Create tasks with titles, descriptions, deadlines, and priorities.
- Edit and delete existing tasks.
- Track task status: Pending, In Progress, and Completed.
- Search tasks by title.
- Filter tasks by status.
- View dashboard statistics.
- Store tasks persistently using MongoDB.

## Screenshots

### Dashboard
![TaskNest Dashboard](screenshots/dashboard1.jpeg)
![TaskNest Dashboard](screenshots/dashboard2.jpeg)

### Task Management
![Task Management](screenshots/tasks.jpeg)

### Add New Task
![Add Task](screenshots/add-task.jpeg)

## Tech Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Tools:** Git, GitHub, VS Code, Code0

## Project Structure

```text
TaskNest/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
├── screenshots/
│   ├── dashboard1.jpeg
│   ├── dashboard2.jpeg
│   ├── tasks.jpeg
│   └── add-task.jpeg
├── .gitignore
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

Code0 was used as an AI-assisted development tool during the development and review of TaskNest.

### Activity 1: Architecture Analysis
- Reviewed the existing project structure and React entry point.
- Recommended a component-based task management architecture.
- Independently verified the suggested structure against the project files.

### Activity 2: Backend Security Review
- Reviewed MongoDB models, Express routes, controllers, and server configuration.
- Identified validation, error-handling, CORS, and authentication concerns.
- Independently tested API validation and CRUD operations.

### Activity 3: Frontend-Backend Integration Review
- Reviewed React components and API service integration.
- Identified error-handling, loading-state, and state-management improvements.
- Independently verified frontend and backend functionality.

### Activity 4: Testing and Quality Review
- Performed a read-only review of CRUD workflows, validation, persistence, security, and testing gaps.
- Identified issues involving failed updates, malformed request bodies, date validation, and deployment configuration.
- Independently verified fixes through application testing, production build, and backend syntax checks.

Code0 recommendations were reviewed and verified before implementation. Code0 was used as an assistant; development decisions and testing were independently performed.

## Known Limitations

- User authentication and individual accounts are not implemented.
- Tasks are currently shared rather than associated with individual users.
- Automated test cases are not yet included; major workflows were manually tested.
- Deadline validation checks the date format but does not verify every calendar date.

## Future Improvements

- User authentication, individual student accounts, and persistent user profiles.
- Task categories and advanced filtering.
- Improved dashboard visualizations.
- Improved mobile responsiveness and accessibility.

## Author

**Bhogela Chetan Sai Sampreeth**

- GitHub: https://github.com/sampreeth2005
- Project Repository: https://github.com/sampreeth2005/TaskNest
