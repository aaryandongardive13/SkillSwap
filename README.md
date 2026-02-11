# SkillSwap Platform

SkillSwap is a peer tutoring and project help platform that connects students with tutors for various skills.

## Project Structure

- `frontend/` - HTML, CSS, and JavaScript files for the frontend
- `backend/` - Node.js backend API

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)

## Setup Instructions

### 1. Install MongoDB

If you don't have MongoDB installed, follow these steps:

1. Download MongoDB Community Edition from the [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the installation wizard
3. Add MongoDB bin directory to your system PATH if needed
4. Create a data directory: `mkdir -p /data/db` (for macOS/Linux) or `md \data\db` (for Windows)
5. Start MongoDB server: `mongod`

### 2. Set Up Backend

1. Navigate to the backend directory:
```
cd backend
```

2. Install dependencies:
```
npm install
```

3. Set up environment variables:
Create a `.env` file in the backend directory with the following variables:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
```

4. Seed the database with initial data:
```
node seeder.js -i
```

5. Start the backend server:
```
npm run dev
```

The backend server will run on http://localhost:5000

### 3. Test the API Connection

1. Open a web browser and navigate to http://localhost:5000/api-test.html
2. Use the test page to verify that the API is working correctly

### 4. Access the Frontend

1. Open a web browser and navigate to http://localhost:5000
2. You should see the SkillSwap homepage
3. You can register a new account or log in with an existing account

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Tutors
- `GET /api/tutors` - Get all tutors
- `GET /api/tutors/:id` - Get tutor by ID
- `POST /api/tutors` - Create tutor profile (protected)
- `PUT /api/tutors/:id` - Update tutor profile (protected)
- `DELETE /api/tutors/:id` - Delete tutor profile (protected)

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create new skill (admin only)
- `PUT /api/skills/:id` - Update skill (admin only)
- `DELETE /api/skills/:id` - Delete skill (admin only)

## Quick Start (Windows)

For Windows users, you can use the batch file to start the server:

1. Navigate to the backend directory
2. Run `start-server.bat`

This will install dependencies, test the MongoDB connection, and start the server.