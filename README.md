# Portfolio Website with Admin & User Dashboards

A modern portfolio website built with React, Tailwind CSS, and Firebase featuring separate admin and user dashboards.

## Features

### Public
- Landing page with portfolio showcase
- Project showcase with filtering
- Skills and experience display
- Contact form

### User Dashboard
- Portfolio overview
- Browse projects, skills, experience
- Contact form
- Social links integration

### Admin Dashboard
- Dashboard overview with stats
- Full CRUD for projects
- Skills management with proficiency levels
- Experience/timeline management
- Message management (read/unread)
- Profile and settings

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State**: React Context
- **Backend**: Firebase (Auth, Firestore)
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Icons**: Lucide React

## Setup

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up Firebase:**
   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Copy your Firebase config to `.env`:
```bash
cp .env.example .env
```

3. **Update `.env` with your Firebase credentials:**
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

4. **Firestore Security Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

5. **Run the development server:**
```bash
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── common/       # Button, Input, Card, Modal, etc.
│   └── layout/       # DashboardLayout, Sidebar, Header
├── context/          # AuthContext, ToastContext
├── firebase/        # Firebase config and services
├── pages/
│   ├── auth/        # Login, Signup, ForgotPassword
│   ├── admin/       # Admin dashboard pages
│   └── user/        # User dashboard pages
└── App.jsx         # Main app with routes
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

1. **Sign up** as a new user
2. **Log in** to access the admin dashboard
3. **Add projects** with title, description, tech stack, and images
4. **Add skills** with categories and proficiency levels
5. **Add experience** with timeline entries
6. **View your portfolio** at the landing page or user dashboard

## Design

- Dark theme with glassmorphism effects
- Gradient accents (Indigo, Violet, Cyan)
- Smooth animations with Framer Motion
- Responsive design for all screen sizes

## License

MIT
