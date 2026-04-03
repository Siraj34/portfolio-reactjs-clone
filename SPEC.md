# Portfolio Website with Admin & User Dashboards

## Concept & Vision

A sophisticated portfolio platform that combines professional presentation with powerful content management. Features a sleek, dark-themed interface with vibrant accent colors, smooth animations, and intuitive navigation. The system separates admin capabilities from visitor experience, allowing portfolio owners to manage their content while providing an immersive viewing experience for potential clients or employers.

## Design Language

### Aesthetic Direction
Modern glassmorphism meets brutalist typography - dark backgrounds with frosted glass cards, sharp typography contrasts, and strategic use of gradient accents. Inspired by premium SaaS dashboards and creative agency portfolios.

### Color Palette
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Violet)
- **Accent**: `#22d3ee` (Cyan)
- **Background**: `#0f172a` (Slate 900)
- **Surface**: `#1e293b` (Slate 800)
- **Text Primary**: `#f8fafc` (Slate 50)
- **Text Secondary**: `#94a3b8` (Slate 400)
- **Success**: `#22c55e`
- **Error**: `#ef4444`
- **Warning**: `#f59e0b`

### Typography
- **Headings**: Inter (700, 600)
- **Body**: Inter (400, 500)
- **Monospace**: JetBrains Mono (code snippets)
- **Scale**: 12px / 14px / 16px / 20px / 24px / 32px / 48px / 64px

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Border radius: 8px (cards), 12px (modals), 9999px (pills)
- Max content width: 1280px

### Motion Philosophy
- Page transitions: Fade + slide up, 300ms ease-out
- Hover effects: Scale 1.02, 150ms ease
- Loading states: Pulse animation, skeleton shimmer
- Micro-interactions: Button press scale 0.98

## Layout & Structure

### Page Architecture
1. **Landing Page** - Hero section, featured projects, skills, contact CTA
2. **User Dashboard** - View portfolio, saved items, contact history
3. **Admin Dashboard** - Full content management, analytics, settings
4. **Authentication Pages** - Login, Signup, Forgot password

### Navigation
- Persistent sidebar for dashboards
- Top header with user menu and notifications
- Breadcrumb navigation within dashboards

### Responsive Strategy
- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Collapsible sidebar on mobile
- Stacked layouts on small screens

## Features & Interactions

### Authentication
- Email/password login and signup
- Google OAuth integration
- Password reset functionality
- Remember me option
- Session persistence
- Protected routes for dashboards

### User Dashboard
- **Portfolio View**: Grid of projects with filtering
- **Project Details**: Modal/page with full project info, images, tech stack
- **Skills Display**: Visual representation of competencies
- **About Section**: Bio, experience timeline, education
- **Contact Form**: Send messages to portfolio owner
- **Save/Bookmark**: Save projects for later viewing

### Admin Dashboard
- **Dashboard Overview**: Stats cards, recent activity, quick actions
- **Projects Management**: CRUD for portfolio projects
- **Skills Management**: Add/edit/delete skills with proficiency levels
- **Experience Management**: Timeline entries for work history
- **Messages**: View and respond to contact form submissions
- **Settings**: Profile settings, theme preferences, Firebase config

### Project CRUD Operations
- Create: Form with title, description, images, tech stack, links, status
- Read: List view with search, filter, pagination
- Update: Edit form pre-populated with existing data
- Delete: Confirmation modal, soft delete option

### Interactions
- **Forms**: Real-time validation, inline error messages
- **Modals**: Slide-in animation, backdrop blur
- **Toasts**: Success/error notifications, auto-dismiss
- **Loading**: Skeleton screens for async data
- **Empty States**: Illustrated placeholders with action prompts

## Component Inventory

### Core Components
1. **Button** - Primary, secondary, outline, ghost, danger variants
2. **Input** - Text, email, password, textarea with validation states
3. **Card** - Project card, stat card, profile card
4. **Modal** - Confirmation, form, detail view
5. **Table** - Sortable, paginated data tables
6. **Sidebar** - Collapsible navigation with icons
7. **Header** - User menu, notifications, breadcrumbs
8. **Toast** - Success, error, warning, info variants
9. **Skeleton** - Loading placeholder animations
10. **Avatar** - User profile images with fallback
11. **Badge** - Status indicators, tags
12. **Progress** - Skill proficiency bars
13. **Timeline** - Experience/education display
14. **FileUpload** - Image upload with preview
15. **Select** - Dropdown with search capability

### States
- Default, hover, active, disabled, loading, error, success
- Focus rings for accessibility
- Reduced motion support

## Technical Approach

### Stack
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State**: React Context + Hooks
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Date**: date-fns

### Firebase Structure
```
/users/{userId}
  - profile: { name, email, avatar, bio, social }
  - projects: [{ id, title, description, images, tech, links, createdAt }]
  - skills: [{ id, name, category, proficiency }]
  - experience: [{ id, company, role, period, description }]
  - messages: [{ id, from, subject, body, read, createdAt }]
  - settings: { theme, notifications }
```

### API Integration
- Firebase Authentication for user management
- Firestore for real-time database
- Firebase Storage for image uploads
- Security rules for data protection

### Security
- Protected routes with authentication checks
- Role-based access (admin vs user)
- Input sanitization
- CORS configuration for Firebase

## File Structure
```
portfolio-app/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── dashboard/
│   ├── context/
│   ├── firebase/
│   ├── hooks/
│   ├── pages/
│   │   ├── auth/
│   │   ├── user/
│   │   └── admin/
│   ├── routes/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── .env.example
```
