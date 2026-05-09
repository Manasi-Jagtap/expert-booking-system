
# 📅 Real-Time Expert Session Booking System

A full-stack MERN application that allows users to browse experts, view real-time available time slots, and book sessions securely.

This project was built as a **Full Stack Machine Test** focusing on real-time updates, scalability, and clean architecture.

---

# 🚀 Live Features

## 👨‍⚕️ Expert Listing

* View all experts
* Search by name
* Filter by category
* Pagination support
* Loading & error states

## 📄 Expert Details

* Detailed expert profile
* Available time slots grouped by date
* Real-time slot updates using Socket.IO

## 📝 Booking System

Users can book a session with:

* Name
* Email
* Phone
* Date & Time Slot
* Notes

✔ Form validation
✔ Prevents double booking
✔ Success & error handling

## 📋 My Bookings

* Fetch bookings by email
* Booking status:

  * Pending
  * Confirmed
  * Completed

---

# ⚡ Real-Time Features

* Socket.IO integration
* Slots update instantly when booked by another user
* Online multi-user support

---

# 🛠 Tech Stack

## Frontend

* React (Vite)
* Tailwind CSS
* Axios
* Socket.IO Client
* React Router

## Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* Socket.IO
* JWT Ready Structure
* REST API Architecture

---

# 📂 Project Structure

```
expert-booking-app
│
├── client (React Frontend)
│   ├── pages
│   ├── components
│   ├── api
│
└── server (Node Backend)
    ├── routes
    ├── controllers
    ├── models
    ├── config
```

---

# 🔐 Critical Features Implemented

### ✅ Prevent Double Booking

System blocks booking if:

* Same expert
* Same date
* Same time slot

Handled using MongoDB query + backend validation.

---

### ⚡ Real-Time Slot Updates

Implemented using Socket.IO:

* Booking emits `slotUpdated`
* All clients refresh available slots instantly.

---

### 🧪 Error Handling

* Input validation
* Proper API responses
* Environment variables support

---

# 🔌 API Endpoints

| Method | Endpoint                   | Description                      |
| ------ | -------------------------- | -------------------------------- |
| GET    | `/api/experts`             | Get experts with search & filter |
| GET    | `/api/experts/:id`         | Get expert details               |
| POST   | `/api/bookings`            | Create booking                   |
| PATCH  | `/api/bookings/:id/status` | Update booking status            |
| GET    | `/api/bookings?email=`     | Get bookings by email            |

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd expert-booking-app
```

---

## 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
```

Run backend:

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 3️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 📸 Screens Included

* Expert Listing Page
* Expert Detail Page
* Booking Form
* My Bookings Page

---

# 🎯 Performance Goals Met

* Chat/slot update latency < 200ms
* Scalable REST API design
* Optimized MongoDB queries
* Clean folder structure

---

# 🧠 Future Improvements

* Authentication (JWT)
* Admin dashboard
* Payment integration
* Email notifications
* Mobile app (React Native)

---
