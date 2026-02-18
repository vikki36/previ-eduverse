# EduVerse - 3D Interactive Learning Platform

A futuristic full-stack 3D learning platform where knowledge exists as floating interactive portals.

## Project Structure

```
eduverse/
├── frontend/          # React + Vite frontend application
│   ├── src/           # Source code
│   ├── public/        # Static assets
│   ├── package.json   # Frontend dependencies
│   └── vite.config.js # Vite configuration
├── backend/           # Node.js + Express backend API
│   ├── routes/        # API routes
│   ├── server.js      # Main server file
│   ├── package.json   # Backend dependencies
│   └── .env.example   # Environment variables template
└── README.md          # This file
```

## Features

- **Authentication** — Login, Register with roles (Student, Teacher, Admin)
- **3D Dashboard** — Floating particle background, glass UI, subject portals
- **Subject/Module System** — Explore subjects, complete modules, track progress
- **Quiz System** — Multiple choice quizzes, scores stored in backend
- **Analytics** — Progress tracking, quiz averages, learning activity
- **Theme Toggle** — Dark/Light mode
- **Mobile Optimized** — 3D disabled on mobile for performance

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Three.js + React Three Fiber
- Framer Motion

### Backend
- Node.js + Express
- Firebase Admin SDK (for auth and data)
- MongoDB (alternative database option)
- CORS, Helmet for security

## Setup

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - Copy `.env.example` to `.env`
   - Add your Firebase credentials or MongoDB URI

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Firebase (if using Firebase):**
   - Copy `.env.example` to `.env`
   - Add your Firebase project credentials

4. **Start the frontend development server:**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Subjects
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:subjectId` - Get subject by ID
- `GET /api/subjects/:subjectId/modules/:moduleId` - Get module details

### Progress
- `GET /api/progress/:userId` - Get user progress for all subjects
- `GET /api/progress/:userId/:subjectId` - Get progress for specific subject
- `POST /api/progress/:userId/:subjectId` - Update subject progress
- `POST /api/progress/:userId/:subjectId/complete` - Mark subtopic complete
- `POST /api/progress/:userId/:subjectId/quiz` - Add quiz score

## Development

### Running Both Services

You can run both frontend and backend simultaneously:

**Terminal 1 (Backend):**
```bash
cd backend && npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend && npm run dev
```

### Building for Production

**Frontend:**
```bash
cd frontend && npm run build
```

**Backend:**
```bash
cd backend && npm start
```

## Future Ready

Architecture supports: AI tutor, VR mode, multiplayer learning rooms, advanced analytics.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
