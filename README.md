# 🚀 TaskFlow Full Stack Project

Enterprise-grade Task Management System built using React, Spring Boot, and MySQL.

---

# 📌 Project Overview

TaskFlow is a full stack task management platform designed to help teams manage projects, assign tasks, track priorities, monitor progress, and maintain communication between admins and employees.

The system provides a clean dashboard, task tracking workflow, project management, urgent task monitoring, and detailed task collaboration features.

This project follows real-world enterprise architecture using:

- Frontend → React.js
- Backend → Spring Boot REST APIs
- Database → MySQL
- API Communication → Fetch API / REST
- Version Control → Git & GitHub

---

# 🎯 Real Life Problem Solved

Managing team tasks manually using WhatsApp, Excel sheets, or verbal communication creates:

- Missed deadlines
- No task tracking
- Poor communication
- No priority management
- No centralized workflow
- No accountability

TaskFlow solves these issues by providing:

✅ Centralized task management  
✅ Real-time task tracking  
✅ Project-based organization  
✅ Priority monitoring  
✅ Task assignment system  
✅ Internal communication through comments  
✅ Clean dashboard for monitoring workflow

---

# ✨ Features

## ✅ Authentication System
- Login page
- Signup page
- Protected routes
- Token storage

---

## ✅ Dashboard System
- Modern dashboard UI
- Task overview
- Sidebar navigation
- Search & filters

---

## ✅ Project Management
- Create projects
- Store projects in MySQL
- Dynamic project dropdown

---

## ✅ Task Management
- Create task
- Delete task
- Task detail page
- Task status tracking
- Priority management
- Assigned employee tracking

---

## ✅ Urgent Task Monitoring
- Dedicated urgent tasks page
- Dynamic urgent task counter

---

## ✅ Real-Time Sidebar Counts
- Total tasks count
- Urgent tasks count
- Dynamic updates after create/delete

---

## ✅ Comments System
- Comment section
- Communication tracking
- Task conversation records

---

## ✅ Responsive UI
- Modern layout
- Sidebar design
- Dashboard cards
- Professional enterprise interface

---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router DOM
- CSS3
- Fetch API

---

## Backend
- Spring Boot
- Spring MVC
- Spring Data JPA
- REST APIs

---

## Database
- MySQL

---

## Tools & Platforms
- Git
- GitHub
- IntelliJ IDEA
- VS Code
- MySQL Workbench
- Postman

---

# 🏗️ System Architecture

```text
Frontend (React)
       ↓
REST API Calls
       ↓
Spring Boot Backend
       ↓
Service Layer
       ↓
Repository Layer (JPA)
       ↓
MySQL Database
```

---

# 📂 Project Structure

```text
TaskFlow-FullStack
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── routes
│   │   ├── context
│   │   ├── services
│   │   ├── styles
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── config
│   └── application.properties
│
└── README.md
```

---

# 📸 Project Screenshots

## 🔐 Login Page

<img width="1920" height="1080" alt="Screenshot 2026-05-14 125131" src="https://github.com/user-attachments/assets/0e0b1df4-0f60-4de4-af97-04b9d9e4f31e" />


---

## 📊 Dashboard

<img width="1920" height="1080" alt="Screenshot 2026-05-14 122347" src="https://github.com/user-attachments/assets/f4955ad7-4133-4616-b729-d04ca1310f11" />


---

## ✅ Create Task

<img width="1920" height="1080" alt="Screenshot 2026-05-14 122956" src="https://github.com/user-attachments/assets/9f047ecd-5c08-40bc-a5f9-e65285aad851" />


---

## 📁 Create Project

<img width="1920" height="1080" alt="Screenshot 2026-05-14 123019" src="https://github.com/user-attachments/assets/d92e6200-0c15-4322-8e43-2b6b11a8d3f6" />


---

## 🚨 Urgent Tasks

<img width="1920" height="1080" alt="Screenshot 2026-05-14 123126" src="https://github.com/user-attachments/assets/d9ba2729-d58f-42d6-9337-ac249a6b1b2e" />


---

## 📄 Task Details

<img width="1920" height="1080" alt="Screenshot 2026-05-14 123100" src="https://github.com/user-attachments/assets/db2349f8-e7be-4a8b-9170-a6b4e4f5a8a3" />


---

## 💬 Comments Section

<img width="1920" height="1080" alt="Screenshot 2026-05-14 123207" src="https://github.com/user-attachments/assets/bb512deb-30fd-4ff3-869d-c83a9e4f7ddd" />

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```bash
git clone https://github.com/Omkar7143/TaskFlow-FullStack.git
```

---

## 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 3️⃣ Backend Setup

Open backend project in IntelliJ IDEA.

Run Spring Boot application.

Backend runs on:

```text
http://localhost:8080
```

---

## 4️⃣ Database Setup

Create MySQL database:

```sql
CREATE DATABASE taskflow;
```

Update:

```properties
application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taskflow
spring.datasource.username=root
spring.datasource.password=your_password
```

---

# 🔌 API Endpoints

## Authentication

```text
POST /api/auth/login
POST /api/auth/register
```

---

## Projects

```text
GET /api/projects
POST /api/projects
```

---

## Tasks

```text
GET /api/tasks
POST /api/tasks
DELETE /api/tasks/{id}
```

---

## Comments

```text
GET /api/comments/task/{taskId}
POST /api/comments/task/{taskId}
```

---

# 📈 Current Development Status

## ✅ Completed

- Authentication UI
- Dashboard
- Sidebar
- Project creation
- Task creation
- Delete task
- Task detail page
- Dynamic sidebar counts
- Comments backend APIs
- MySQL integration
- GitHub deployment

---

## 🚧 In Progress

- Real comment integration
- Edit task functionality
- File attachments
- Loading states
- Error handling improvements

---

## 🔮 Future Improvements

- JWT authentication
- Role based access control
- File upload system
- Notifications
- Analytics dashboard
- Docker deployment
- Cloud deployment
- CI/CD pipeline
- Real-time updates using WebSockets

---

# 📌 Real Life Workflow Example

## Admin
- Creates project
- Assigns tasks
- Sets priorities
- Monitors urgent work

## Employee
- Views assigned tasks
- Updates task status
- Adds comments
- Tracks deadlines

This improves:
- Productivity
- Accountability
- Communication
- Workflow automation

---

# 👨‍💻 Author

## Omkar Jadhav

- Java Full Stack Developer
- Spring Boot Developer
- React Developer

GitHub:
👉 https://github.com/Omkar7143

---

# ⭐ Project Goal

The goal of TaskFlow is to simulate a real-world enterprise task management system while practicing:

- Full Stack Development
- REST API Architecture
- Database Design
- React Frontend Development
- Spring Boot Backend Development
- Real Project Workflow

---

# 📜 License

This project is developed for educational and portfolio purposes.
