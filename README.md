🚀 Property Maintenance Management System (TaskForge)

A Full Stack Property Maintenance Management System built using FastAPI (Backend) and React.js (Frontend) that streamlines maintenance workflows between Tenants, Admins, and Technicians.

The system allows tenants to raise maintenance requests, admins to manage and convert them into tasks, and technicians to resolve assigned work efficiently.

This project demonstrates real-world SaaS architecture, role-based access control, and structured workflow management.

📌 Project Overview

Property managers often handle maintenance requests through calls, emails, or messaging platforms, which leads to poor tracking and delays.

This system provides a centralized platform where:

Tenants create maintenance requests

Admins manage and assign work

Technicians update progress

Tasks are tracked through a structured workflow

🏗️ System Workflow
Tenant creates request
        ↓
Admin reviews request
        ↓
Admin converts request into task
        ↓
Admin assigns technician
        ↓
Technician updates progress
        ↓
Task marked as completed

🛠️ Tech Stack
✅ Backend

FastAPI

SQLAlchemy ORM

SQLite Database

Pydantic Validation

JWT Authentication

REST API Architecture

✅ Frontend

React.js

Tailwind CSS

Axios

React Router

Component-based architecture

⚙️ Backend Architecture
📂 Backend Structure
app/
│
├── api/
│   ├── auth/                # Authentication APIs
│   ├── admin/               # Admin operations
│   ├── tasks/               # Task management APIs
│   ├── projects/            # Project management
│   └── tenant_request/      # Tenant request APIs
│
├── models/
│   ├── user.py
│   ├── project.py
│   ├── task.py
│   ├── tenant_request.py
│   └── activity_log.py
│
├── core/
│   ├── security.py          # JWT logic
│   └── init_admin.py
│
├── db/
│   ├── database.py
│   └── session.py
│
└── main.py

✅ Backend Features
Authentication

JWT-based login system

Secure password hashing

Role-based authorization

User Roles

Tenant

Admin

Technician

Tenant Request APIs

Create maintenance request

View own requests

Request status tracking

Admin APIs

View all tenant requests

Convert request to task

Manage users

Assign technician

Task APIs

Create task

Update task

Assign task

Update status

Delete task

Activity Logging

Tracks important system actions

Task assignment logs

🎨 Frontend Architecture
📂 Frontend Structure
src/
│
├── api/
│   ├── apiClient.js
│   ├── authApi.js
│   ├── projectApi.js
│   └── adminRequestApi.js
│
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── TenantRequests.jsx
│   ├── AdminRequests.jsx
│   └── Projects.jsx
│
├── auth/
│   └── AuthContext.jsx
│
└── AppRoutes.jsx

✅ Frontend Features
Authentication UI

Login & Registration forms

Role-based navigation

Tenant Dashboard

Create maintenance requests

View submitted requests

Real-time UI updates without reload

Admin Dashboard

View all tenant requests

Convert request to task

Request status updates

Admin-only controls

Task Management UI

View tasks by project

Assign technician

Update task status

🔐 Role Permissions
Action	Tenant	Admin	Technician
Create Request	✅	❌	❌
View All Requests	❌	✅	❌
Convert Request to Task	❌	✅	❌
Assign Technician	❌	✅	❌
Update Task Status	❌	❌	✅
🔌 API Overview
Auth
POST /api/auth/login
POST /api/auth/register

Tenant Requests
POST /api/requests
GET  /api/requests

Admin
GET  /api/admin/requests
POST /api/admin/requests/{id}/convert

Tasks
POST   /api/projects/{id}/tasks
GET    /api/projects/{id}/tasks
PATCH  /api/tasks/{id}/status
PATCH  /api/tasks/{id}/assign
DELETE /api/tasks/{id}

⚙️ Setup Instructions
Backend Setup
git clone <repo-url>
cd project-folder

python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt
uvicorn app.main:app --reload


Backend runs at:

http://127.0.0.1:8000


Swagger Docs:

http://127.0.0.1:8000/docs

Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173

📈 Current Progress

✅ Authentication system
✅ Role-based authorization
✅ Tenant request workflow
✅ Admin request management
✅ Convert request → task feature
✅ Task assignment system
✅ React + FastAPI integration

🚀 Future Improvements

Image upload for requests

Email/In-app notifications

Technician workload tracking

Dashboard analytics

Docker deployment

Cloud deployment

👨‍💻 Author

Vivekanand Kumawat
Full Stack Developer
IIT Madras BS in Data Science