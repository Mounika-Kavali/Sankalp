# HRMS Web Application Documentation

## Table of Contents

1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Technology Stack](#technology-stack)
4. [Core Features](#core-features)
5. [Authentication & Authorization](#authentication--authorization)
6. [Key Components](#key-components)
7. [State Management](#state-management)
8. [API Integration](#api-integration)
9. [Deployment](#deployment)

## Introduction

This Human Resource Management System (HRMS) web application is designed to streamline HR processes, employee performance management, and team collaboration. The application provides a comprehensive suite of tools for managing employee data, performance reviews, goals, and reporting.

## Project Structure

The project follows a feature-based architecture with the following main directories:

```
src/
├── assets/            # Static assets like images
├── common/            # Reusable UI components
├── components/        # Shared components used across features
├── constants/         # Application constants and enums
├── contexts/          # React contexts
├── controllers/       # API controllers
├── features/          # Feature modules
├── hooks/             # Custom React hooks
├── interfaces/        # TypeScript interfaces
├── layouts/           # Layout components
├── middlewares/       # Redux middlewares
├── routes/            # Application routing
├── services/          # Service layer
├── slices/            # Redux slices
├── store/             # Redux store configuration
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
```

### Feature Modules

The application is organized into feature modules, each representing a distinct functional area:

- **dashboard**: Main dashboard and overview
- **goals**: Employee goal setting and tracking
- **login**: Authentication and user login
- **my-team**: Team management for managers
- **performance-overview**: Performance metrics and visualization
- **profile**: User profile management
- **reports**: Reporting and analytics
- **shared-performance-reviews**: Collaborative performance reviews

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI) v5
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Form Handling**: React Hook Form
- **Authentication**: Microsoft Azure AD (MSAL)
- **API Communication**: Axios
- **Data Visualization**: Recharts
- **Rich Text Editing**: React Quill
- **Date Handling**: date-fns, dayjs
- **Notifications**: React Toastify, React Hot Toast

## Core Features

### Dashboard

The dashboard provides a central hub for users to access key information and navigate to different modules of the application. It currently displays a welcome screen with the potential to show performance metrics, notifications, and quick links.

### Goals Management

The goals module allows employees to:

- Set and track professional goals
- Participate in goal cycles
- Schedule and document one-on-one meetings
- View goal progress and status

The module is organized into tabs for different aspects of goal management, including "About Goals" and "1:1 Events".

### Team Management

The "My Team" module provides managers with tools to:

- View team members and their details
- Edit employee information
- Upload and download employee data in bulk via Excel templates
- Filter and search for specific employees

### Performance Overview

The performance overview module offers two main views:

- **Employee View**: For individual employees to track their performance
- **Manager View**: For managers to monitor team performance

Features include:

- Performance metrics visualization
- Filtering by manager
- Sorting options
- Data export functionality
- Kanban-style board for visualizing employee status

### Profile Management

The profile module displays user information including:

- Basic profile details
- Personal information
- Contact details

### Reporting

The reporting module dynamically loads available reports based on the user's role. Reports are presented as clickable items that navigate to specific report pages.

### Shared Performance Reviews

This module facilitates collaborative performance reviews with tabs for:

- Review invites (reviews you've been asked to participate in)
- Reviewers (people who are reviewing your performance)

## Authentication & Authorization

The application uses Microsoft Azure Active Directory (MSAL) for authentication. The authentication flow includes:

1. User clicks the login button
2. Microsoft login popup appears
3. User authenticates with Microsoft credentials
4. Application receives JWT token and stores it
5. User details are fetched based on the employee ID in the token
6. Role-based access control restricts features based on user permissions

The `AuthGuard` component ensures that protected routes are only accessible to authenticated users.

## Key Components

### Common UI Components

The application includes a rich set of reusable UI components:

- Form fields (TextField, SelectField, DateField)
- Custom Table for data display
- Rich Text Editor and Display
- Toast notifications
- Loading indicators
- Modal dialogs
- Custom buttons

### Custom Hooks

The application leverages custom hooks for shared logic:

- `useAppNavigation`: Simplified navigation
- `useToaster`: Toast notification management
- `usePerformanceData`: Fetching performance data
- `useEmployeeFiltersAndSorting`: Employee data filtering and sorting
- `useModalState`: Modal dialog state management
- `useResponsiveDimensions`: Responsive design utilities

## State Management

The application uses Redux Toolkit for state management, organized into slices:

- `auth`: Authentication state
- `userDetails`: Current user information
- `employeeDetails`: Employee data
- `employeePerformance`: Performance metrics
- `appraisal`: Appraisal process data
- `competency`: Competency assessments
- `objective`: Employee objectives
- `event`: Calendar events and meetings
- `reports`: Reporting data
- `toaster`: Toast notification state

## API Integration

The application communicates with various backend APIs defined in `src/constants/APIs.ts`:

- Admin endpoints for system management
- Employee endpoints for personal information
- Appraisal endpoints for performance reviews
- Objectives endpoints for goal management
- Events endpoints for scheduling meetings

API requests are handled through the `ApiController` and HTTP service layer with Axios.

## Deployment

The project includes Docker and Kubernetes configuration for containerized deployment:

- `Dockerfile`: Container definition
- `k8s/`: Kubernetes manifests for dev and prod environments
- `gitlab-ci.yml`: CI/CD pipeline configuration

The application can be run locally using:

```bash
npm install
npm run dev
```

For production builds:

```bash
npm run build
```

The application is configured to run on port 3000 in development mode.