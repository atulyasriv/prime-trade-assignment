# Prime Trade Task Management System

A production-ready Task Management REST API built as part of the PrimeTrade Backend Developer Internship Assignment.

## Key Highlights

- JWT-based Authentication & Authorization
- Role-Based Access Control (User/Admin)
- Secure Password Hashing using bcrypt
- Full CRUD Operations for Task Management
- PostgreSQL Database with Prisma ORM
- API Versioning (`/api/v1`)
- Input Validation & Error Handling
- Swagger API Documentation
- React Frontend for API Consumption

## Architecture

### Backend

```text
src/
├── config/
├── controllers/
├── middleware/
├── routes/
├── validators/
├── app.js
└── server.js
```

### Frontend

```text
src/
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── services/
│   └── api.js
├── App.jsx
└── main.jsx
```

## Tech Stack

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)

### Frontend

- React.js
- Axios
- Vite

### Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Role-Based Access Control

## Features

### Authentication Module

- User Registration
- User Login
- JWT Token Generation
- Password Hashing

### Authorization Module

- User Access
- Admin Access
- Route Protection Middleware

### Task Management Module

- Create Task
- View Tasks
- Update Task
- Delete Task

### API Documentation

- Swagger UI
- Postman Collection

## API Endpoints

### Authentication

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
```

### Tasks

```http
GET    /api/v1/tasks
POST   /api/v1/tasks
PUT    /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
```

### Admin

```http
GET /api/v1/admin/users
```

---

## Database Design

### User

| Field    | Type         |
| -------- | ------------ |
| id       | Integer      |
| name     | String       |
| email    | String       |
| password | String       |
| role     | USER / ADMIN |

### Task

| Field       | Type    |
| ----------- | ------- |
| id          | Integer |
| title       | String  |
| description | String  |
| completed   | Boolean |
| userId      | Integer |

## Running Locally

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Documentation

Swagger UI:

http://localhost:5000/api-docs

## Scalability Considerations

- Stateless JWT Authentication
- Modular MVC Architecture
- API Versioning Strategy
- PostgreSQL for Relational Scaling
- Prisma Abstraction Layer
- Redis Caching Ready
- Docker Deployment Ready
- Microservice Migration Ready

## Future Enhancements

- Refresh Tokens
- Redis Caching
- Docker Compose Setup
- CI/CD using GitHub Actions
- Audit Logging
- Task Search & Filtering

## Author

Atulya Srivastava
