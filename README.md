# SheBuilds Full Stack Development Tasks

Welcome to my **SheBuilds Full Stack Development** task repository.

This repository contains the tasks and mini-projects completed as part of the **SheBuilds Full Stack Development Program**, covering SDLC, HTML5, forms, JavaScript, ES6, React, Node.js, Express, MongoDB, REST APIs and basic web development.

---

## Modules & Projects

### Module 1 — SDLC

#### 1. SDLC

A webpage explaining the **Software Development Life Cycle (SDLC)** and its different stages, applied to an AI-based Hospital Management System.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%201/SDLC/sdlc.html

---

### Module 2 — HTML & Forms

#### 2. Calendar

A simple HTML-based calendar displaying dates and important occasions.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%202/Calendar/calendar.html

#### 3. Calculator

A simple calculator that performs basic arithmetic operations such as addition, subtraction, multiplication, and division.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%202/Calculator/calculator.html

#### 4. Login Page

A standalone login page with username and password fields, along with sign-in and sign-up functionality.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%202/Login%20Page/login.html

#### 5. Registration Page

A registration form containing user details such as name, email, phone number, date of birth, and password.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%202/Registration%20Page/registration.html

---

### Module 3 — JavaScript & ES6

#### 6. Event Management System

A simple event management system that allows users to enter and display event details such as event name, type, date, time, venue, organizer, and description.

The project uses **JavaScript ES6 features** for handling event data and dynamically updating the event board.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%203/Event%20Management%20System/event_management.html

#### 7. Student Application Form

A student application form for collecting student details and displaying submitted information.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%203/Student%20Application%20Form/student_registration.html

---

### Module 4 — React

#### 8. Task 1

A React-based task developed using **Vite and JavaScript**.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%204/Task1/

#### 9. Task 2

A React-based task developed using **Vite and JavaScript**.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%204/Task2/

#### 10. Task 3

A React-based task developed using **Vite and JavaScript**.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%204/Task3/

#### 11. Task 4

A React-based application developed using **Vite and JavaScript**, demonstrating React components, state management, and interactive functionality.

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%204/Task4/

#### 12. Task 5 — Student Placement Dashboard

A React-based **Student Placement Dashboard** developed using **Vite and JavaScript**.

The application provides:

- Student Login and Registration
- Profile Management
- Job Openings
- Company Search and Location Filtering
- Job Application Tracking
- Interview Schedule
- Notifications
- Dashboard Application Statistics
- Placement Application Trends
- React Router navigation
- Context API for authentication and application state
- Form validation
- Responsive user interface

**Live Demo:**

https://danyaramesh1647-lang.github.io/danya_fullstack_task/Module%204/Task5/

---

### Module 5 — Node.js & Express

#### 13. Express Server

A basic **Node.js and Express** server with routes, along with separate files for CRUD operations, authentication and middleware.

**Routes in `server.js`:**

- `GET /` returns "Welcome to Express Server!"
- `GET /students` returns "Students List"

**Other files:** `Get.js`, `GetAll.js`, `Post.js`, `Put.js`, `Delete.js` (CRUD), `Authentication.js`, `loggin.js`, `Customermiddleware.js`, `CustomerMiddleware2.js` (authentication, logging and middleware).

**How to run:**

```bash
cd "Module 5"
npm install
node server.js
```

The server runs at `http://localhost:3000`.

**Output:**

Home route (`/`):

![Home route](Module%205/screenshots/1_home.png)

Students route (`/students`):

![Students route](Module%205/screenshots/2_students.png)

> Module 5 is a backend project, so there is no live demo. Run it locally using the steps above.

---

### Module 6 — MongoDB

#### 14. MongoDB CRUD Operations

MongoDB CRUD operations executed in **mongosh** on a `college` database with a `students` collection. All commands are in `Module 6/mongodb_commands.js`.

Covers `insertMany`, `find`, `updateOne`, `updateMany`, `replaceOne`, `deleteOne`, `deleteMany`, and the update operators `$set`, `$unset`, `$push` and `$pull`.

**Output:**

Insert and find:

![Insert and find](Module%206/screenshots/1_insert_find.png)

Update operations:

![Update](Module%206/screenshots/2_update.png)

Replace and delete:

![Delete](Module%206/screenshots/3_delete.png)

> Module 6 runs in the MongoDB shell, so there is no live demo. The screenshots show the output.

---

### Module 7 — Task Management API (Milestone Project 3)

#### 15. Task Management REST API

A backend REST API built with **Node.js, Express.js and MongoDB (Mongoose)** to manage tasks. Data is stored in **MongoDB Atlas** and the API is deployed on **Render**. Full documentation is in the [Module 7 README](Module%207/README.md).

**Features:**

- Create, view, update and delete tasks (full CRUD)
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date or due date
- Task summary with total, pending, in-progress and completed counts
- Input validation and centralised error handling with proper HTTP status codes
- Tested with Postman, with the exported collection included

**Live API:**

https://task-management-api-sn18.onrender.com/

> The API runs on Render's free tier, so the first request after idle time may take 30 to 50 seconds.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JavaScript ES6
- Bootstrap
- React
- React Router
- Vite
- Context API
- Node.js
- Express
- MongoDB
- Mongoose
- MongoDB Atlas
- Render
- Postman
- Git
- GitHub
- GitHub Pages

---

## Project Structure

```text
danya_fullstack_task/
│
├── Module 1/
│   └── SDLC/
│       └── sdlc.html
│
├── Module 2/
│   ├── Calendar/
│   │   └── calendar.html
│   ├── Calculator/
│   │   └── calculator.html
│   ├── Login Page/
│   │   └── login.html
│   └── Registration Page/
│       └── registration.html
│
├── Module 3/
│   ├── Event Management System/
│   │   └── event_management.html
│   └── Student Application Form/
│       └── student_registration.html
│
├── Module 4/
│   ├── Task1/
│   ├── Task2/
│   ├── Task3/
│   ├── Task4/
│   └── Task5/
│
├── Module 5/
│   ├── server.js
│   ├── Get.js, GetAll.js, Post.js, Put.js, Delete.js
│   ├── Authentication.js, loggin.js
│   ├── Customermiddleware.js, CustomerMiddleware2.js
│   ├── package.json
│   └── screenshots/
│
├── Module 6/
│   ├── mongodb_commands.js
│   └── screenshots/
│
└── Module 7/
    ├── config/, controllers/, middleware/, models/, routes/
    ├── postman/
    ├── screenshots/
    ├── server.js
    ├── package.json
    └── README.md
```