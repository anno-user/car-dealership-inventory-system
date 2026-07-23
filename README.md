# 🚗 Car Dealership Inventory System

A modern full-stack vehicle inventory management system built with **React**, **TypeScript**, **Django REST Framework**, and **JWT Authentication**.

The application allows dealerships to manage vehicle inventory, purchase vehicles, restock inventory, and securely manage users with role-based access control.

---

![React](https://img.shields.io/badge/React-19-blue?logo=react)

![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)

![Django](https://img.shields.io/badge/Django-5-green?logo=django)

![License](https://img.shields.io/badge/License-MIT-yellow)

![Status](https://img.shields.io/badge/Status-Completed-success)

## 📸 Screenshots

## Login

![Login](docs/screenshots/login.png)

---

## Dashboard

![Dashboard](docs/screenshots/dashboard.png)

---

## Vehicles

![Vehicles](docs/screenshots/vehicles.png)


## 🌟 Project Highlights

- Feature-Based React Architecture
- JWT Authentication with Django REST Framework
- Role-Based Access Control (Admin/User)
- Reusable UI Components
- React Query for Server State Management
- Responsive Monochrome Dashboard
- RESTful API Integration

## 🏗️ Architecture

```text
React + TypeScript
        │
        ▼
React Query + Axios
        │
        ▼
Django REST Framework
        │
        ▼
SQLite Database
```

## ✅ Project Status

- [x] JWT Authentication
- [x] User Registration
- [x] Role-Based Authorization
- [x] Vehicle CRUD
- [x] Purchase & Restock
- [x] Dashboard
- [x] Responsive UI
- [x] React Query Integration
- [x] REST API

# ✨ Features

## Authentication

- JWT Authentication
- User Registration
- User Login
- Protected Routes
- Current User Endpoint
- Role-Based Authorization
- Logout

---

## Dashboard

- Dashboard Overview
- Inventory Statistics
- Recent Vehicles
- Quick Actions

---

## Vehicle Management

- Add Vehicle
- Update Vehicle
- Delete Vehicle (Admin)
- Purchase Vehicle
- Restock Vehicle (Admin)
- Search Vehicles
- Filter Vehicles
- Sorting
- Stock Status

---

## UI Features

- Modern Dashboard
- Responsive Layout
- Sidebar Navigation
- Navbar
- Modal Forms
- Delete Confirmation Dialog
- Restock Dialog
- Toast Notifications
- Reusable Components
- Monochrome Design System

---

# 🛠 Tech Stack

## Frontend

- React 19
- TypeScript
- React Router
- React Query (TanStack Query)
- Axios
- Tailwind CSS
- Lucide React

## Backend

- Django
- Django REST Framework
- Simple JWT
- Django Filter

## Database

- SQLite

---

# 📂 Project Structure

```
car-dealership-inventory-system/
│
├── backend/
│   ├── config/
│   ├── apps/
│   │   ├── authentication/
│   │   └── vehicles/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

---

# 🏗 Architecture

## Frontend

- Feature Based Architecture
- Reusable UI Components
- Custom Hooks
- Context API
- React Query
- Protected Routing

## Backend

- Django REST Framework
- ViewSets
- Serializers
- JWT Authentication
- Role-Based Permissions
- Service Layer

---

# 🔐 User Roles

## Admin

- Add Vehicles
- Edit Vehicles
- Delete Vehicles
- Restock Vehicles
- Purchase Vehicles

## User

- Add Vehicles
- Edit Vehicles
- Purchase Vehicles
- View Dashboard

Users cannot:

- Delete Vehicles
- Restock Vehicles

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/api/auth/register/` |
| POST | `/api/auth/login/` |
| GET | `/api/auth/me/` |

---

## Vehicles

| Method | Endpoint |
|---------|----------|
| GET | `/api/vehicles/` |
| POST | `/api/vehicles/` |
| PUT | `/api/vehicles/{id}/` |
| DELETE | `/api/vehicles/{id}/` |
| POST | `/api/vehicles/{id}/purchase/` |
| POST | `/api/vehicles/{id}/restock/` |

---

# ⚙️ Installation

## Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Future Improvements

- Email Verification
- Forgot Password
- Vehicle Images
- Reports & Analytics
- Pagination
- Export Inventory
- Docker Deployment
- AWS Deployment

---

# Learning Outcomes

This project helped me learn:

- React with TypeScript
- Django REST Framework
- JWT Authentication
- Role-Based Authorization
- React Query
- Feature-Based Architecture
- API Integration
- Reusable Component Design
- Modern UI/UX Design

---

# Author

**John Snow**

GitHub: https://github.com/<your-username>

---

## License

This project is created for educational purposes.