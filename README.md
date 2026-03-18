# StudyShare Backend 🚀

The backend for StudyShare is a robust Node.js/Express API that manages student authentication, study materials, a Q&A community, and a gamified points system.

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ORM
- **Security**: JWT (JSON Web Tokens), Bcrypt for password hashing
- **File Management**: Multer for handling PDF and image uploads
- **Environment**: Dotenv for configuration

## 🔑 Core Features
- **User Authentication**: Secure sign-up and login flow.
- **Material Management**: Upload, retrieve, and filter study notes.
- **Q&A System**: Interactive student discussion forum.
- **Points Engine**: Automated credit awarding for uploads and community participation.
- **Leaderboard**: Real-time ranking of top contributors.

---

## 📡 API Documentation

### 1. Authentication & Profile (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register a new student account | No |
| POST | `/login` | Login and receive a JWT token | No |
| GET | `/me` | Get current user's profile and stats | Yes |
| PUT | `/profile` | Update academic details (name, college, branch, semester) | Yes |
| POST | `/profile-picture` | Upload/Update profile picture | Yes |
| DELETE | `/profile-picture` | Remove current profile picture | Yes |
| GET | `/leaderboard` | Get top 5 contributors by points | No |

### 2. Study Materials (`/api/notes`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get all materials (with filtering by semester/search) | No |
| GET | `/:id` | Get full details of a specific material | No |
| POST | `/upload` | Upload a new study note (PDF/Doc) | Yes |
| POST | `/:id/download` | Increment the download counter for a note | No |

### 3. Q&A Community (`/api/comments`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/:noteId` | Get all questions/discussions for a material | No |
| POST | `/` | Post a new question or reply | Yes |

### 4. Favorites (`/api/favorites`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/me` | Get the list of notes saved by the user | Yes |
| POST | `/` | Toggle a note as favorite (Save/Unsave) | Yes |

---

## ⚙️ Setup & Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

3. **Run the Server**:
   ```bash
   # Development mode with nodemon
   npm run dev

   # Production mode
   npm start
   ```

## 📂 Folder Structure
- `src/controllers`: Business logic for each feature.
- `src/models`: Mongoose schemas for User, Note, Comment, and Favorite.
- `src/routes`: API endpoint definitions.
- `src/middleware`: Custom middleware (Auth, Error handling).
- `src/utils`: Helper functions (File upload config).
- `uploads/`: Local storage for uploaded files.

---
Developed for the **StudyShare** Ecosystem.
