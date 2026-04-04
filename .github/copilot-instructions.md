# Copilot Instructions for HRMS Web Application

This document guides AI coding agents working in this codebase. It summarizes essential architecture, workflows, and conventions unique to this project.

## Architecture & Major Components
- **Frontend:** React 18 + TypeScript, built with Vite, styled using Material-UI (MUI v5).
- **Feature-based structure:** Each business domain (dashboard, goals, login, my-team, etc.) is a subfolder in `src/features/`. Shared UI and logic live in `src/common/`, `src/components/`, and `src/hooks/`.
- **State Management:** Redux Toolkit (`src/slices/`, `src/store/`).
- **Routing:** React Router v6 (`src/routes/`).
- **Authentication:** Microsoft Azure AD via MSAL (`msalConfig.ts`, `src/features/login/`).
- **API Communication:** Axios, with controllers in `src/controllers/` and service logic in `src/services/`.
- **Data Visualization:** Recharts for charts (see `EmployeeStageDistributionChart.tsx`).

## Developer Workflows
- **Install:** `npm install` (Node v16+ required)
- **Run Dev Server:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Preview Production Build:** `npm run preview`
- **Prepare Husky Hooks:** `npm run prepare`
- **Environment Variables:** Set up `.env` with `VITE_API_URL`, `VITE_AZURE_CLIENT_ID`, `VITE_AZURE_TENNANT_ID`, `VITE_REDIRECT_URI`.
- **Docker:** Build and run with `docker build -t hrms-web .` and `docker run -p 80:80 hrms-web`.
- **Kubernetes:** Manifests in `k8s/` for cluster deployment.
- **CI/CD:** GitLab pipeline (see `.gitlab-ci.yml`).

## Project-Specific Patterns & Conventions
- **Feature Isolation:** All business logic, components, and styles for a feature are kept within its folder in `src/features/`.
- **Shared Components:** Use `src/common/` and `src/components/` for reusable UI elements (e.g., `FormTextField.tsx`, `ToastMessage.tsx`).
- **Constants & Enums:** Centralized in `src/constants/`.
- **Custom Hooks:** Place in `src/hooks/` (e.g., `useEmployeeFiltersAndSorting.ts`).
- **API Controllers:** Encapsulate API calls in `src/controllers/` (e.g., `ApiController.ts`).
- **Redux Slices:** Each domain has its own slice in `src/slices/`.
- **Type Definitions:** Use `src/interfaces/` and `src/types/` for TypeScript types.
- **Material-UI Theming:** Custom styles in `App.scss`, `index.css`, and constants in `src/constants/styleConstants.ts`.

## Integration Points
- **Azure AD:** MSAL config in `msalConfig.ts` and login logic in `src/features/login/`.
- **API:** All backend communication via Axios, configured in controllers/services.
- **Charts:** Recharts for data visualization in performance and dashboard features.
- **Kubernetes/Docker:** See `k8s/` and `Dockerfile` for deployment.

## Key Files & Directories
- `src/features/` — Feature modules
- `src/common/`, `src/components/` — Shared UI
- `src/controllers/`, `src/services/` — API and business logic
- `src/slices/`, `src/store/` — Redux state
- `src/constants/` — App-wide constants
- `msalConfig.ts` — Azure AD config
- `Dockerfile`, `k8s/` — Deployment
- `.env` — Environment variables

## Documentation
- See `user-guide.md`, `technical-documentation.md`, and `documentation.md` for more details.

---

**Feedback:** If any section is unclear or missing, please specify so it can be improved for future AI agents.
