# Mental Health Support Forum

A safe and supportive online platform where users can share experiences, seek emotional support, and engage in anonymous discussions related to mental health.

---

## Features

### User Authentication

* Register and Login using JWT Authentication
* Secure password hashing with bcrypt

### Anonymous Posting

* Users can create posts anonymously
* Identity is hidden from other users while remaining available for moderation

### Community Support

* Create posts under categories such as:

  * Anxiety
  * Depression
  * Grief
  * Relationships
  * Stress
  * General
  * Crisis

### Comments & Discussions

* Reply to posts
* Anonymous commenting support
* Community interaction through discussions

### Support Reactions

* Upvote posts
* Upvote comments
* Prevent duplicate voting

### Crisis Resources

* Dedicated crisis support page
* Mental health helpline information
* Emergency assistance resources

### Real-Time Features

* Socket.IO integration
* Live post updates
* Live comment updates
* Live support reaction updates

---

## Tech Stack

### Frontend

* React
* Vite
* React Router DOM
* Axios
* CSS Modules

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Socket.IO

---

## Project Structure

frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── context/
│ ├── hooks/
│ ├── services/
│ └── App.jsx

backend/
├── config/
├── middleware/
├── models/
├── routes/
├── sockets/
└── server.js

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=mongodb://localhost:27017/mental-health-forum
PORT=5000
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

---

## API Routes

### Authentication

POST /api/auth/register

POST /api/auth/login

### Posts

GET /api/posts

GET /api/posts/:id

POST /api/posts

POST /api/posts/:id/upvote

DELETE /api/posts/:id

### Comments

GET /api/comments/:postId

POST /api/comments/:postId

POST /api/comments/:id/upvote

DELETE /api/comments/:id

---



