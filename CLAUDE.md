# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Vite and hot module reloading
- `npm run build` - Build production bundle
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Architecture Overview

This is a React-based crypto portfolio application with the following key architectural components:

### State Management
- **Redux Toolkit** with TypeScript for global state management
- Store configuration in `src/state/store.ts`
- Auth state managed via `src/state/authSlice.ts` with async thunks for Firebase operations
- Portfolio state (planned) via `src/state/portfolioSlice.ts`

### Authentication
- Firebase Auth integration for user management
- Firebase config in `src/config/firebase.js`
- Auth state includes signup, login, and logout async actions
- Protected and auth-based routing implemented

### Routing Structure
- React Router DOM for navigation
- **AuthRoute**: Redirects authenticated users away from login/signup pages
- **ProtectedRoute**: Requires authentication to access protected pages
- Main routes:
  - `/login` - Login page (redirects to dashboard if authenticated)
  - `/signup` - Signup page (redirects to dashboard if authenticated)  
  - `/portfolio` - Main portfolio page (protected)
  - `/` - Redirects to signup
  - `*` - Catch-all redirects to login

### Component Structure
- Layout component with sidebar navigation in `src/components/layout/layout.tsx`
- Authentication components in `src/components/auth/`
- Navigation guards in `src/components/nav/`
- Portfolio components in `src/components/portfolio/`

### Type Definitions
- Auth types: `src/types/authTypes.ts`
- Portfolio types: `src/types/portfolioTypes.ts` (includes Asset, Portfolio, PortfolioSnapshot interfaces)
- Service types: `src/types/servicesTypes.ts` (for wallet/exchange integration)
- Chart types: `src/types/charts.ts`
- Navigation types: `src/types/navTypes.ts`

### Key Dependencies
- **@reduxjs/toolkit** - State management
- **firebase** - Authentication and backend services
- **react-router-dom** - Client-side routing
- **recharts** - Chart visualization
- **@tanstack/react-query** - Server state management
- **wagmi** + **viem** - Ethereum wallet integration

### Development Notes
- TypeScript throughout with strict typing
- Redux state includes loading states for async operations
- Authentication state listener component manages Firebase auth state synchronization
- Portfolio functionality is currently stubbed but has complete type definitions for future implementation