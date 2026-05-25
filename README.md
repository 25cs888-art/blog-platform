# 📝 Inkwell — Blog Platform

A full-stack blogging platform with user authentication, post management, and a rich comment system. Built with **Node.js**, **Express**, **MongoDB**, and a premium **Vanilla JS** frontend.

---

## ✨ Features

- 🔐 **User Authentication** — JWT-based register/login with bcrypt password hashing
- ✍️ **Blog Posts** — Create, edit, delete posts with a markdown-style editor
- 💬 **Comments** — Add, delete, and like comments on any post
- ❤️ **Likes** — Like/unlike posts and comments
- 🔍 **Search & Filter** — Search posts by keyword and filter by tags
- 📄 **Pagination** — Paginated post listing
- 👤 **Profile Management** — View stats, edit bio/username, manage own posts
- 📱 **Responsive UI** — Dark glassmorphism design, works on all screen sizes

---

## 🛠 Tech Stack

| Layer      | Technology                    |
|-----------|-------------------------------|
| Frontend  | HTML5, CSS3, Vanilla JavaScript |
| Backend   | Node.js, Express.js            |
| Database  | MongoDB + Mongoose ODM         |
| Auth      | JWT + bcryptjs                 |

---

## 📁 Project Structure

```
Blog Platform/
├── server/               # Backend API
│   ├── config/db.js      # MongoDB connection
│   ├── middleware/auth.js # JWT middleware
│   ├── models/           # Mongoose models (User, Post, Comment)
│   ├── routes/           # API routes (auth, posts, comments)
│   ├── .env              # Environment variables
│   └── server.js         # Express entry point
└── client/               # Frontend
    ├── index.html        # Home / Blog Feed
    ├── login.html        # Login page
    ├── register.html     # Register page
    ├── post.html         # Single post + comments
    ├── create-post.html  # Create new post
    ├── edit-post.html    # Edit existing post
    ├── profile.html      # User profile & my posts
    ├── css/style.css     # Full design system
    └── js/api.js         # API client & utilities
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/blog-platform.git
   cd blog-platform
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   
   Edit `server/.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/blogplatform
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5000
   ```

---

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint     | Description          | Auth |
|--------|-------------|----------------------|------|
| POST   | /register   | Register new user    | No   |
| POST   | /login      | Login user           | No   |
| GET    | /me         | Get current user     | Yes  |
| PUT    | /profile    | Update profile       | Yes  |

### Posts (`/api/posts`)
| Method | Endpoint       | Description            | Auth |
|--------|---------------|------------------------|------|
| GET    | /             | Get all posts          | No   |
| GET    | /my           | Get my posts           | Yes  |
| GET    | /:id          | Get single post        | No   |
| POST   | /             | Create post            | Yes  |
| PUT    | /:id          | Update post            | Yes  |
| DELETE | /:id          | Delete post            | Yes  |
| PUT    | /:id/like     | Like/unlike post       | Yes  |

### Comments (`/api/comments`)
| Method | Endpoint         | Description              | Auth |
|--------|-----------------|--------------------------|------|
| GET    | /post/:postId   | Get comments for post    | No   |
| POST   | /post/:postId   | Add comment              | Yes  |
| PUT    | /:id            | Edit comment             | Yes  |
| DELETE | /:id            | Delete comment           | Yes  |
| PUT    | /:id/like       | Like/unlike comment      | Yes  |

---

## 🌐 Environment Variables

| Variable    | Description                  | Default                           |
|------------|------------------------------|-----------------------------------|
| PORT        | Server port                  | 5000                              |
| MONGO_URI   | MongoDB connection string    | mongodb://localhost:27017/blogplatform |
| JWT_SECRET  | Secret key for JWT tokens    | (required)                        |
| JWT_EXPIRE  | JWT token expiry             | 7d                                |
| NODE_ENV    | Environment mode             | development                       |

---

## 📸 Screenshots

> Home Page • Single Post • Comment Section • Profile Page

---

## 📄 License

MIT © 2024 Inkwell Blog Platform
