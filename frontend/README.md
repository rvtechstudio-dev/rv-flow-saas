# RV Flow SaaS — Role-Based Workflow & Operations Dashboard

A full-stack MERN (MongoDB, Express.js, React, Node.js) workflow management dashboard built for managing client leads, bookings, inventory entries, and staff operations with role-based access control.

## Key Features

- **Authentication & Role-Based Access Control (RBAC):** Secure user registration and sign-in powered by JWT (`jsonwebtoken`) and `bcryptjs` password hashing, supporting `User` (personal workspace) and `Admin` (full workspace visibility & team management) roles.
- **User-Scoped Data Isolation:** Standard users view and manage only their own records, while Admins monitor and manage entries across all accounts.
- **Full CRUD Operations:** Create, search, filter by status (`New`, `In Progress`, `Closed`), update statuses inline, and delete records with persistent MongoDB storage.
- **Live Analytics & KPIs:** Real-time pipeline value, active record counts, completion rates, and module-wise breakdown charts powered by Recharts.
- **Responsive Dark UI:** Built with React, Tailwind CSS, Lucide Icons, and Axios interceptors for automatic Bearer token injection.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Recharts, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Tokens (JWT), bcryptjs, CORS, Morgan
- **Database:** MongoDB

## Folder Structure

```text
Custom Web/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── .env.example
│   └── server.js
└── frontend/
    └── src/
        ├── api/axiosInstance.js
        ├── components/layout/
        └── pages/
            ├── auth/Login.jsx
            └── dashboard/