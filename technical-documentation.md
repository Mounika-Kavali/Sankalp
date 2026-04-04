# HRMS Web Application Technical Documentation

## Table of Contents

1. [Development Environment Setup](#development-environment-setup)
2. [Code Architecture](#code-architecture)
3. [Component Structure](#component-structure)
4. [State Management](#state-management)
5. [Authentication Implementation](#authentication-implementation)
6. [API Integration](#api-integration)
7. [Form Handling](#form-handling)
8. [Routing System](#routing-system)
9. [Error Handling](#error-handling)
10. [Performance Optimization](#performance-optimization)
11. [Testing Strategy](#testing-strategy)
12. [Build and Deployment](#build-and-deployment)

## Development Environment Setup

### Prerequisites

- Node.js (v16+)
- npm (v8+) or yarn
- Git

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following variables:
   ```
   VITE_API_URL=<backend_api_url>
   VITE_AZURE_CLIENT_ID=<azure_client_id>
   VITE_AZURE_TENNANT_ID=<azure_tenant_id>
   VITE_REDIRECT_URI=<redirect_uri>
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Code Architecture

### Feature-Based Structure

The application follows a feature-based architecture where each feature is a self-contained module with its own components, hooks, and state management. This approach promotes:

- **Modularity**: Features can be developed, tested, and maintained independently
- **Scalability**: New features can be added without affecting existing ones
- **Code organization**: Related code is grouped together

### Folder Structure Conventions

Each feature typically follows this structure:

```
feature-name/
├── components/       # UI components specific to this feature
├── hooks/            # Custom hooks for this feature
├── interfaces/       # TypeScript interfaces
├── services/         # API services
├── utils/            # Utility functions
├── index.tsx         # Main entry point
```

### Shared Code

Code shared across features is organized in the following directories:

- `src/common/`: Reusable UI components
- `src/hooks/`: Application-wide custom hooks
- `src/utils/`: Utility functions
- `src/constants/`: Application constants
- `src/interfaces/`: Shared TypeScript interfaces

## Component Structure

### Component Patterns

The application uses several component patterns:

1. **Container/Presentation Pattern**: Separating data fetching and state management (containers) from UI rendering (presentation)
2. **Compound Components**: Related components grouped together (e.g., Form and FormField)
3. **Higher-Order Components**: For cross-cutting concerns like authentication
4. **Render Props**: For sharing behavior between components

### Example Component Structure

```tsx
// Container component
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployeeData } from 'src/slices/employeeSlice';
import EmployeeView from './EmployeeView';

const EmployeeContainer: React.FC = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(state => state.employee);
  
  useEffect(() => {
    dispatch(fetchEmployeeData());
  }, [dispatch]);
  
  return (
    <EmployeeView 
      data={data}
      loading={loading}
      error={error}
    />
  );
};

export default EmployeeContainer;

// Presentation component
import React from 'react';
import { CircularProgress, Alert } from '@mui/material';
import { EmployeeData } from 'src/interfaces/employee';

interface EmployeeViewProps {
  data: EmployeeData[];
  loading: boolean;
  error: string | null;
}

const EmployeeView: React.FC<EmployeeViewProps> = ({ data, loading, error }) => {
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  
  return (
    <div>
      {/* Render employee data */}
    </div>
  );
};

export default EmployeeView;
```

## State Management

### Redux Toolkit Implementation

The application uses Redux Toolkit for state management. The store is configured in `src/store/index.ts`:

```tsx
import { configureStore } from '@reduxjs/toolkit';
import authReducer from 'src/slices/authSlice';
import employeeReducer from 'src/slices/employeeSlice';
// Import other reducers

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employee: employeeReducer,
    // Add other reducers
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(/* custom middleware */),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Redux Slices

State is organized into slices using Redux Toolkit's `createSlice` function:

```tsx
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEmployees } from 'src/services/employeeService';

export const fetchEmployeeData = createAsyncThunk(
  'employee/fetchEmployees',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchEmployees();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const employeeSlice = createSlice({
  name: 'employee',
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Synchronous reducers
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployeeData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEmployeeData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch employees';
      });
  },
});

export default employeeSlice.reducer;
```

### Custom Hooks for Redux

The application provides custom hooks for accessing Redux state and dispatch:

```tsx
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from 'src/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

## Authentication Implementation

### MSAL Configuration

The application uses Microsoft Authentication Library (MSAL) for Azure AD authentication. The configuration is defined in `src/auth/msalConfig.ts`:

```tsx
import { PublicClientApplication, Configuration } from '@azure/msal-browser';

const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENNANT_ID}`,
    redirectUri: import.meta.env.VITE_REDIRECT_URI,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ['openid', 'profile', 'email'],
};

export const msalInstance = new PublicClientApplication(msalConfig);

// Initialize MSAL
let msalInitPromise: Promise<void> | null = null;

export const ensureMsalInitialized = async () => {
  if (!msalInitPromise) {
    msalInitPromise = msalInstance.initialize();
  }
  return msalInitPromise;
};
```

### Authentication Hooks

The application provides custom hooks for authentication:

```tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { msalInstance, loginRequest, ensureMsalInitialized } from 'src/auth/msalConfig';
import { setAuthToken, setUserDetails } from 'src/slices/authSlice';
import { fetchUserDetails } from 'src/services/userService';

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loginHandler = async () => {
    try {
      setLoading(true);
      await ensureMsalInitialized();
      
      const loginResponse = await msalInstance.loginPopup(loginRequest);
      const token = loginResponse.accessToken;
      
      dispatch(setAuthToken(token));
      
      // Fetch user details
      const userDetails = await fetchUserDetails(token);
      dispatch(setUserDetails(userDetails));
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, loginHandler };
};
```

### Protected Routes

The application uses an `AuthGuard` component to protect routes that require authentication:

```tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from 'src/hooks/reduxHooks';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { token } = useAppSelector(state => state.auth);
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

export default AuthGuard;
```

## API Integration

### API Service Structure

The application uses a service layer for API communication:

```tsx
import axios from 'axios';
import { getAuthToken } from 'src/utils/authUtils';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for authentication
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors (401, 403, etc.)
    return Promise.reject(error);
  }
);

export default apiClient;
```

### API Controllers

The application uses controller classes to organize API calls:

```tsx
import apiClient from 'src/services/apiClient';
import { API_ENDPOINTS } from 'src/constants/APIs';

export class EmployeeController {
  static async getEmployees(params) {
    return apiClient.get(API_ENDPOINTS.ADMIN.GET_EMPLOYEE_DETAILS, { params });
  }
  
  static async getEmployeeById(id) {
    return apiClient.get(`${API_ENDPOINTS.ADMIN.GET_EMPLOYEE_DETAILS}/${id}`);
  }
  
  static async updateEmployee(id, data) {
    return apiClient.put(`${API_ENDPOINTS.ADMIN.GET_EMPLOYEE_DETAILS}/${id}`, data);
  }
}
```

## Form Handling

### React Hook Form Implementation

The application uses React Hook Form for form management:

```tsx
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button, Box } from '@mui/material';

// Form validation schema
const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
});

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
}

const EmployeeForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
    },
  });
  
  const onSubmit = (data: FormData) => {
    console.log(data);
    // Submit data to API
  };
  
  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Controller
        name="firstName"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="First Name"
            fullWidth
            margin="normal"
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
          />
        )}
      />
      
      <Controller
        name="lastName"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Last Name"
            fullWidth
            margin="normal"
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
          />
        )}
      />
      
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message}
          />
        )}
      />
      
      <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
        Submit
      </Button>
    </Box>
  );
};

export default EmployeeForm;
```

## Routing System

### React Router Configuration

The application uses React Router v6 for routing. The routes are defined in `src/routes/Routes.tsx`:

```tsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthGuard from 'src/components/AuthGuard';
import MainLayout from 'src/layouts/MainLayout';
import LoginPage from 'src/features/login';
import DashboardPage from 'src/features/dashboard';
import ProfilePage from 'src/features/profile';
import GoalsPage from 'src/features/goals';
import MyTeamPage from 'src/features/my-team';
import PerformanceOverviewPage from 'src/features/performance-overview';
import ReportsPage from 'src/features/reports';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected routes */}
      <Route element={<AuthGuard><MainLayout /></AuthGuard>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/my-team" element={<MyTeamPage />} />
        <Route path="/performance" element={<PerformanceOverviewPage />} />
        <Route path="/reports/*" element={<ReportsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
      
      {/* Redirect root to dashboard or login */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
```

### Navigation Hooks

The application provides custom hooks for navigation:

```tsx
import { useNavigate, useLocation } from 'react-router-dom';

export const useAppNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const goToDashboard = () => navigate('/dashboard');
  const goToProfile = () => navigate('/profile');
  const goToGoals = () => navigate('/goals');
  const goToMyTeam = () => navigate('/my-team');
  const goToPerformance = () => navigate('/performance');
  const goToReports = () => navigate('/reports');
  
  const goBack = () => navigate(-1);
  
  return {
    goToDashboard,
    goToProfile,
    goToGoals,
    goToMyTeam,
    goToPerformance,
    goToReports,
    goBack,
    currentPath: location.pathname,
  };
};
```

## Error Handling

### Global Error Boundary

The application uses an error boundary component to catch and handle errors:

```tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Box, Typography, Button } from '@mui/material';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log error to monitoring service
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Something went wrong
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {this.state.error?.message || 'An unexpected error occurred'}
          </Typography>
          <Button variant="contained" onClick={this.handleReset}>
            Try Again
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### API Error Handling

The application handles API errors using a consistent approach:

```tsx
import { createAsyncThunk } from '@reduxjs/toolkit';
import { showErrorToast } from 'src/slices/toasterSlice';

export const fetchData = createAsyncThunk(
  'data/fetchData',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // API call
      return data;
    } catch (error) {
      // Show toast notification
      dispatch(showErrorToast(error.message || 'Failed to fetch data'));
      
      // Return error for the reducer
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
```

## Performance Optimization

### React.memo and useMemo

The application uses React.memo and useMemo to optimize rendering performance:

```tsx
import React, { useMemo } from 'react';

interface EmployeeListItemProps {
  employee: Employee;
  onSelect: (id: string) => void;
}

const EmployeeListItem: React.FC<EmployeeListItemProps> = React.memo(({ employee, onSelect }) => {
  const handleClick = () => {
    onSelect(employee.id);
  };
  
  return (
    <div onClick={handleClick}>
      {employee.name}
    </div>
  );
});

const EmployeeList: React.FC<{ employees: Employee[] }> = ({ employees }) => {
  const sortedEmployees = useMemo(() => {
    return [...employees].sort((a, b) => a.name.localeCompare(b.name));
  }, [employees]);
  
  const handleSelect = (id: string) => {
    console.log('Selected:', id);
  };
  
  return (
    <div>
      {sortedEmployees.map(employee => (
        <EmployeeListItem 
          key={employee.id}
          employee={employee}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
};
```

### Code Splitting

The application uses React.lazy and Suspense for code splitting:

```tsx
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { CircularProgress } from '@mui/material';

// Lazy-loaded components
const Dashboard = lazy(() => import('src/features/dashboard'));
const Profile = lazy(() => import('src/features/profile'));
const Goals = lazy(() => import('src/features/goals'));

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/goals" element={<Goals />} />
      </Routes>
    </Suspense>
  );
};
```

## Testing Strategy

### Unit Testing with Jest and React Testing Library

The application uses Jest and React Testing Library for unit testing:

```tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from 'src/components/Button';

describe('Button component', () => {
  test('renders button with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });
  
  test('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
  
  test('applies variant styles correctly', () => {
    render(<Button variant="contained">Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass('MuiButton-contained');
  });
});
```

### Integration Testing

The application uses integration tests to verify component interactions:

```tsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from 'src/slices/authSlice';
import LoginPage from 'src/features/login';

// Mock MSAL
jest.mock('src/auth/msalConfig', () => ({
  msalInstance: {
    loginPopup: jest.fn().mockResolvedValue({ accessToken: 'test-token' }),
  },
  loginRequest: { scopes: ['test'] },
  ensureMsalInitialized: jest.fn().mockResolvedValue(),
}));

// Mock API service
jest.mock('src/services/userService', () => ({
  fetchUserDetails: jest.fn().mockResolvedValue({ id: '1', name: 'Test User' }),
}));

describe('LoginPage integration', () => {
  let store;
  
  beforeEach(() => {
    store = configureStore({
      reducer: {
        auth: authReducer,
      },
    });
  });
  
  test('logs in user and redirects to dashboard', async () => {
    const { getByRole } = render(
      <Provider store={store}>
        <BrowserRouter>
          <LoginPage />
        </BrowserRouter>
      </Provider>
    );
    
    // Click login button
    fireEvent.click(getByRole('button', { name: /login/i }));
    
    // Wait for login process to complete
    await waitFor(() => {
      expect(store.getState().auth.token).toBe('test-token');
      expect(store.getState().auth.user).toEqual({ id: '1', name: 'Test User' });
    });
  });
});
```

## Build and Deployment

### Vite Configuration

The application uses Vite for building. The configuration is defined in `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@mui/icons-material'],
          redux: ['redux', 'react-redux', '@reduxjs/toolkit'],
        },
      },
    },
  },
});
```

### Docker Configuration

The application includes a Dockerfile for containerization:

```dockerfile
# Build stage
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### CI/CD Pipeline

The application includes a GitLab CI/CD configuration:

```yaml
stages:
  - test
  - build
  - deploy

test:
  stage: test
  image: node:16-alpine
  script:
    - npm ci
    - npm run test

build:
  stage: build
  image: docker:20.10.16
  services:
    - docker:20.10.16-dind
  script:
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_REF_SLUG .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_REF_SLUG

deploy_dev:
  stage: deploy
  image: bitnami/kubectl:latest
  script:
    - kubectl apply -f k8s/dev/
  environment:
    name: development
  only:
    - develop

deploy_prod:
  stage: deploy
  image: bitnami/kubectl:latest
  script:
    - kubectl apply -f k8s/prod/
  environment:
    name: production
  only:
    - main
```