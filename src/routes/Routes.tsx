/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";
import { Outlet } from "react-router-dom";
import AuthGuard from "@/components/AuthGuard";
import ProfileIndex from "@/features/profile/index";
import ReportsDashboard from "@/features/reports";
import ReportsList from "@/features/reports/ReportsList";
import SharedPerformanceIndex from "@/features/shared-performance-reviews";
import OneOnOneQuestions from "@/features/goals/components/one-on-one-tab/components/OneOnOneQuestions";
import GuideIndex from "@/features/guide";
import { getPath } from "@/utils/pathUtils";
import paths from "@/paths";
import GoalsIndex from "@/features/goals";
import OneOnOneIndex from "@/features/goals/components/one-on-one-tab";
import GoalsDetailsIndex from "@/features/goals/components/goals-details";

const Layout = lazy(() => import('@/layouts/Layout'));
const Index = lazy(() => import('@/features/login'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const EmployeesIndex = lazy(() => import('@/features/my-team/index'));
const ErrorPage = lazy(() => import('@/common/ErrorPage'));
const PerformanceOverviewIndex = lazy(() => import('@/features/performance-overview/index'));
const StageDetail = lazy(() => import('@/features/guide/components/StageDetail'));
const ZustandDemoPage = lazy(() => import('@/zustand-store/comparison/ZustandDemoPage'));

const routes: RouteObject[] = [
  {
    path: getPath(paths.root),
    element: <Index />
  },
  {
    element: (
      <Layout>
        <Suspense fallback="Please wait.....">
          <Outlet />
        </Suspense>
      </Layout>
    ),
    children: [
      {
        path: paths.dashboard.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={DashboardPage} />
          }
        ]
      },
      {
        path: paths.employeeDetails.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={EmployeesIndex} />
          }
        ]
      },
      {
        path: paths.me.path.slice(1),
        element: <AuthGuard Component={ProfileIndex} />
      },
      {
        path: paths.empGoal.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={GoalsIndex} />
          },
          {
            path: ':employeeId',
            element: <AuthGuard Component={GoalsIndex} />
          }
        ]
      },
      {
        path: paths.goal.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={GoalsIndex} />
          },
          {
            path: "one_on_one/:employeeId",
            element: <AuthGuard Component={GoalsIndex} />
          },
          {
            path: "one_on_one/:employeeId/:eventStatusId",
            element: <AuthGuard Component={OneOnOneQuestions} />
          },
          {
            path: "employee_one_on_one/:employeeId",
            children: [
              {
                index: true,
                element: <AuthGuard Component={OneOnOneIndex} />
              },
              {
                path: ":eventStatusId",
                element: <AuthGuard Component={OneOnOneQuestions} />
              }
            ]
          },
          {
            path: "employee_goal",
            children: [
              {
                index: true,
                element: <AuthGuard Component={EmployeesIndex} />
              },
              {
                path: ":employeeId",
                element: <AuthGuard Component={EmployeesIndex} />
              }
            ]
          },
          {
            path: "self_goal/:appraisalId",
            element: <AuthGuard Component={GoalsDetailsIndex} />
          },
          {
            path: "employee_goal_form",
            children: [
              {
                index: true,
                element: <AuthGuard Component={GoalsIndex} />
              },
              {
                path: ":appraisalId",
                element: <AuthGuard Component={GoalsDetailsIndex} />
              }
            ]
          },
          {
            path: "shared_employee_goal_form/:appraisalId/:sharedReviewId",
            element: <AuthGuard Component={GoalsDetailsIndex} />
          }
        ]
      },
      {
        path: paths.guide.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={GuideIndex} />
          },
          {
            path: ":stageId",
            element: <AuthGuard Component={StageDetail} />
          }
        ]
      },
      // --- END OF MODIFICATION ---
      {
        path: paths.reports.path.slice(1),
        children: [
          {
            index: true,
            element: <AuthGuard Component={ReportsDashboard} />
          },
          {
            path: ":reportPath",
            element: <AuthGuard Component={ReportsList} />
          }
        ]
      },
      {
        path: paths.sharedReviews.path.slice(1),
        element: <AuthGuard Component={SharedPerformanceIndex} />
      },
      {
        path: paths.performanceOverview.path.slice(1),
        element: <AuthGuard Component={PerformanceOverviewIndex} />
      },
      {
        path: paths.settings.path.slice(1),
        element: <AuthGuard Component={ErrorPage} />
      },
      {
        path: paths.notifications.path.slice(1),
        element: <AuthGuard Component={ErrorPage} />
      },
      {
        path: paths.error.path,
        element: <AuthGuard Component={ErrorPage} />
      },
      // ── Zustand Demo (dev only) ──────────────────────────────────────────
      ...(import.meta.env.DEV ? [{
        path: 'zustand-demo',
        element: <ZustandDemoPage />
      }] : [])
    ]
  }
];

export default routes;
