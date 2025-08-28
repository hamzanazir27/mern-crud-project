# **CRUD MERN Stack Mini Project**

A simple **CRUD application** using **MongoDB, Express, React, Node.js** (MERN) with **industry-standard structure**, environment variables, and modular code.

---

## **Live Deployment**

Access the deployed application here: [https://mern-crud-fawn.vercel.app/](https://mern-crud-fawn.vercel.app/)

---

## **Features**

- Create, Read, Update, Delete users
- Separate **API layer** for frontend
- Separate **controllers, routes, models** for backend
- Environment variables using **`.env`**
- CORS enabled for frontend-backend communication
- Clean, reusable UI components with CSS files

---

## **Tech Stack**

- **Frontend:** React (Vite), Axios, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Environment:** dotenv

---

## **Folder Structure**

```
frontend/
│── src/
│   ├── api/           # Axios API calls
│   ├── components/    # Home, Create, Update, UserTable
│   ├── styles/        # CSS files
│   └── App.jsx

backend/
│── config/            # MongoDB connection
│── controllers/       # CRUD logic
│── models/            # Mongoose models
│── routes/            # Express routes
│── .env               # Environment variables
│── server.js
```

---

## **API Endpoints**

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/users`     | Get all users   |
| GET    | `/api/users/:id` | Get single user |
| POST   | `/api/users`     | Create new user |
| PATCH  | `/api/users/:id` | Update user     |
| DELETE | `/api/users/:id` | Delete user     |

---

## **Environment Variables**

**Backend (.env):**

```
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/crud-mern
```

**Frontend (.env):**

```
VITE_API_BASE_URL=http://localhost:8000/api/users
```

---

## **Industry Standard Practices Implemented**

- Separate **frontend & backend folders**
- **Controllers** for business logic
- **Routes** for endpoints
- **Models** for DB schema
- **Axios API layer** in frontend
- **CORS** configured for frontend domain
- **Environment variables** for secrets and URLs
- **Reusable CSS files** for clean UI
- **Error handling** with proper HTTP status codes

---

---
