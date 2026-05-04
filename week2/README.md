# Student API

## Project Overview
This project is a REST API built using Node.js, Express, and MySQL.

It manages student records from the Student Management database created in Week 1.

---

## Features
- Express server setup
- MySQL database connection
- CRUD operations
- Input validation
- Error handling
- API testing with Postman

---

## Technologies Used
- Node.js
- Express.js
- MySQL
- XAMPP
- Postman

---

## Installation

Install dependencies:

```bash
npm install
```

Run the server:

```bash
node server.js
```

---

## Environment Setup

Create a `.env` file with:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=student_management
PORT=3000
```

---

## API Endpoints

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Create student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

---

## Testing
The API was tested using Postman.

Database changes were verified using phpMyAdmin.

---

## Author
Fluxify Internship Program