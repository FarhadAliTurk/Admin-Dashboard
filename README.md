# Admin Dashboard

A production-ready Admin Dashboard Web Application built with React, Vite, TypeScript, and Tailwind CSS. This application features a modern UI/UX, authentication, user management, and data visualization.

## Features

- **Authentication**: Email/Password login with protected routes. (Mock: `admin@example.com` / `password`)
- **Dashboard**: Interactive charts and statistics cards.
- **User Management**: Full CRUD operations for users with role and status management.
- **Post Management**: Full CRUD operations for posts with categories and status.
- **Settings**: Profile settings and Dark/Light mode toggle.
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop.
- **Persistence**: Application state is persisted using `localStorage`.

## Tech Stack

- **Framework**: React 19 (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Routing**: React Router 7
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utils**: date-fns, clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository (if applicable) or navigate to the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build

Build for production:
```bash
npm run build
```

## Folder Structure

```
src/
 ├── components/       # Reusable UI components
 ├── context/         # Global state (Auth, Theme, Data)
 ├── data/            # Mock data and seeds
 ├── hooks/           # Custom hooks
 ├── layouts/         # Layout components (DashboardLayout)
 ├── pages/           # Page components (Dashboard, Users, Login)
 ├── types/           # TypeScript interfaces
 ├── utils/           # Utility functions
 └── App.tsx          # Main application entry
```

## Deployment

This app is ready for deployment on Vercel or Netlify.
1. Connect your repository.
2. Set build command: `npm run build`
3. Set output directory: `dist`
