/* eslint-disable @typescript-eslint/no-explicit-any */
export interface PathConfig {
  id: number;
  label: string;
  path: string;
  external?: boolean;
  parent?: string;
  breadcrumbHidden?: boolean;
}

export interface DynamicPathConfig extends PathConfig {
  // eslint-disable-next-line no-unused-vars
  getById?: (...args: (string | number)[]) => string;
  [key: string]: any;
}

const { VITE_TICKET_URL } = import.meta.env;

export const paths = {
  root: {
    id: 1,
    label: "Home",
    path: "/"
  },
  dashboard: {
    id: 2,
    label: "Dashboard",
    path: "/dashboard",
    parent: "root"
  },
  guide: {
    id: 22,
    label: "User Guide",
    path: "/user_guide",
    parent: "root",
    stage: {
      id: 221,
      label: "Stage",
      path: "/user_guide/:stageId",
      parent: "guide",
      getPath: (stageId: string) => `/user_guide/${stageId}`
    }
  },
  employeeDetails: {
    id: 3,
    label: "Employees List",
    path: "/my_team",
    parent: "root",
    getById: (employeeId: string | number) => `/my_team/${employeeId}`
  },
  me: {
    id: 4,
    label: "My Profile",
    path: "/me",
    parent: "root"
  },
  goal: {
    id: 5,
    label: "My Goals",
    path: "/goal",
    parent: "root",
    selfGoalById: {
      id: 51,
      label: "Goal Details",
      path: "/goal/self_goal/:appraisalId",
      parent: "goal",
      getPath: (appraisalId: string | number) => `/goal/self_goal/${appraisalId}`
    },
    oneOnOne: {
      id: 52,
      label: "My Events",
      path: "/goal/one_on_one/:employeeId",
      parent: "goal",
      getPath: (employeeId: string | number) => `/goal/one_on_one/${employeeId}`
    },
    oneOnOneWithStatus: {
      id: 53,
      label: "About Event",
      path: "/goal/one_on_one/:employeeId/:eventStatusId",
      parent: "goal.oneOnOne",
      getPath: (employeeId: string | number, eventStatusId: string | number) => `/goal/one_on_one/${employeeId}/${eventStatusId}`
    },
    employeeOneOnOne: {
      id: 55,
      label: "Employee Events",
      path: "/goal/employee_one_on_one/:employeeId",
      parent: "goal",
      getPath: (employeeId: string | number) => `/goal/employee_one_on_one/${employeeId}`
    },
    employeeOneOnOneWithStatus: {
      id: 56,
      label: "About Employee Event",
      path: "/goal/employee_one_on_one/:employeeId/:eventStatusId",
      parent: "goal.employeeOneOnOne",
      getPath: (employeeId: string | number, eventStatusId: string | number) => `/goal/employee_one_on_one/${employeeId}/${eventStatusId}`
    },
    employeeGoal: {
      id: 57,
      label: "Employee Goal",
      path: "/goal/employee_goal",
      parent: "goal"
    },
    employeeGoalById: {
      id: 58,
      label: "Employee Goal Details",
      path: "/goal/employee_goal/:employeeId",
      parent: "goal.employeeGoal",
      getPath: (employeeId: string | number) => `/goal/employee_goal/${employeeId}`
    },
    appraisalForm: {
      id: 59,
      label: "Appraisal Form",
      path: "/goal/appraisal_form/:appraisalId",
      parent: "goal",
      getPath: (appraisalId: string | number) => `/goal/appraisal_form/${appraisalId}`
    },
    appraisalCompetencies: {
      id: 60,
      label: "Competencies",
      path: "/goal/appraisal_form/:appraisalId/competencies",
      parent: "goal.appraisalForm",
      getPath: (appraisalId: string | number) => `/goal/appraisal_form/${appraisalId}/competencies`
    },
    selfGoalObjectives: {
      id: 61,
      label: "Objectives",
      path: "/goal/:appraisalId/objectives",
      parent: "goal.selfGoalById",
      getPath: (appraisalId: string | number) => `/goal/self_goal/${appraisalId}/objectives`
    },
    employeeGoalForm: {
      id: 62,
      label: "Employee Goal Details",
      path: "/goal/employee_goal_form/:employeeId",
      parent: "goal",
      getPath: (employeeId: string | number) => `/goal/employee_goal/${employeeId}`
    },
    employeeGoalFormById: {
      id: 63,
      label: "Employee Goal Details",
      path: "/goal/employee_goal_form/:appraisalId",
      parent: "goal.employeeGoalForm",
      getPath: (appraisalId: string | number) => `/goal/employee_goal_form/${appraisalId}`
    },
    sharedEmployeeGoalForm: {
      id: 64,
      label: "Shared Employee Goal Form",
      path: "/goal/shared_employee_goal_form/:appraisalId/:sharedReviewId",
      parent: "goal.employeeGoalForm",
      getPath: (appraisalId: string | number, sharedReviewId: string | number) => `/goal/shared_employee_goal_form/${appraisalId}/${sharedReviewId}`
    },
    appraisalList: {
      id: 65,
      label: "Appraisal List",
      path: "/goal",
      parent: "root"
    }
  },
  empGoal: {
    id: 5,
    label: "Employee Goals",
    path: "/employee_goal/:employeeId",
    parent: "root",
    getById: (employeeId: string | number) => `/employee_goal/${employeeId}`
    // employeeGoalById: {
    //   id: 51,
    //   label: "Employee Goal Details",
    //   path: "/employee_goal/:employeeId",
    //   parent: "empGoal",
    //   getPath: (employeeId: string | number) => `/employee_goal/${employeeId}`
    // }
  },
  reports: {
    id: 6,
    label: "Reports",
    path: "/reports",
    parent: "root",
    reportPath: {
      id: 61,
      label: "Report Details",
      path: "/reports/:reportPath",
      parent: "reports",
      getPath: (reportPath: string) => `/reports/${reportPath}`
    }
  },
  sharedReviews: {
    id: 7,
    label: "Shared Reviews",
    path: "/sharedReviews",
    parent: "root"
  },
  performanceOverview: {
    id: 8,
    label: "Performance Overview",
    path: "/performance_overview",
    parent: "root"
  },
  settings: {
    id: 9,
    label: "Settings",
    path: "/settings",
    parent: "root"
  },
  notifications: {
    id: 10,
    label: "Notifications",
    path: "/notifications",
    parent: "root"
  },
  tickets: {
    id: 11,
    label: "Tickets",
    path: VITE_TICKET_URL,
    external: true,
    parent: "root"
  },
  error: {
    id: 12,
    label: "Not Found",
    path: "*",
    parent: "root"
  }
} as const;

export default paths;
