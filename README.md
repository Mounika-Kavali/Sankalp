# HRMS Web Application

A comprehensive Human Resource Management System (HRMS) web application built with React, TypeScript, and Material UI.

## Overview

This HRMS web application provides a complete solution for managing employee data, performance reviews, goal setting, and team management. It features a modern, responsive UI and integrates with Microsoft Azure AD for authentication.

## Features

- **Authentication & Authorization**: Secure login via Microsoft Azure AD
- **Dashboard**: Overview of key metrics and quick access to features
- **Employee Profile Management**: View and manage employee information
- **Goals Management**: Set, track, and manage professional goals
- **One-on-One Meetings**: Schedule and document meetings
- **Team Management**: Tools for managers to oversee team members
- **Performance Overview**: Visualizations and metrics of employee performance
- **Reports**: Access to various pre-configured reports
- **Shared Performance Reviews**: Collaborative performance review process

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

## Prerequisites

- Node.js (v16+)
- npm (v8+) or yarn
- Git

## Installation

1. Clone the repository

```bash
git clone https://gitlab.sparity.com/hrms/hrms_web.git
cd hrms_web
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```
VITE_API_URL=<backend_api_url>
VITE_AZURE_CLIENT_ID=<azure_client_id>
VITE_AZURE_TENNANT_ID=<azure_tenant_id>
VITE_REDIRECT_URI=<redirect_uri>
```

4. Start the development server

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to check for code quality issues
- `npm run preview` - Preview the production build locally
- `npm run prepare` - Set up Husky for Git hooks

## Project Structure

The project follows a feature-based architecture:

```
src/
├── assets/            # Static assets like images
├── common/            # Reusable UI components
├── components/        # Shared components used across features
├── constants/         # Application constants and enums
├── contexts/          # React contexts
├── controllers/       # API controllers
├── features/          # Feature modules
│   ├── dashboard/     # Dashboard feature
│   ├── goals/         # Goals management feature
│   ├── login/         # Authentication feature
│   ├── my-team/       # Team management feature
│   ├── performance-overview/ # Performance metrics feature
│   ├── profile/       # User profile feature
│   ├── reports/       # Reporting feature
│   └── shared-performance-reviews/ # Performance reviews feature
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
├── App.tsx            # Main application component
├── main.tsx           # Entry point
└── vite-env.d.ts      # Vite environment type definitions
```

## Documentation

For more detailed information, please refer to the following documentation:

- [User Guide](./user-guide.md) - Guide for end users
- [Technical Documentation](./technical-documentation.md) - Detailed technical information for developers
- [Project Documentation](./documentation.md) - Comprehensive project overview

## Deployment

### Docker

The application includes a Dockerfile for containerization:

```bash
# Build the Docker image
docker build -t hrms-web .

# Run the container
docker run -p 80:80 hrms-web
```

### Kubernetes

Kubernetes manifests are available in the `k8s/` directory for deployment to Kubernetes clusters.

## GitLab Integration

### Repository Setup

If you're setting up a new repository, use the following commands:

```bash
cd existing_repo
git remote add origin https://gitlab.sparity.com/hrms/hrms_web.git
git branch -M main
git push -uf origin main
```

### CI/CD Pipeline

This project uses GitLab CI/CD for continuous integration and deployment. The pipeline is configured in the `.gitlab-ci.yml` file and includes stages for testing, building, and deploying the application.

### Project Integrations

Set up project integrations at: https://gitlab.sparity.com/hrms/hrms_web/-/settings/integrations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Create a new merge request

## License

This project is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.
