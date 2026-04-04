interface GrantedPermissions {
    dashboard: {
      Admin: boolean;
      Hr: boolean;
      Employee: boolean;
    };
    employee_details_tab: {
      active: boolean;
      create: boolean;
      update: boolean;
      fetch: boolean;
      delete: boolean;
    };
    apiUrlAccess: string[];
  }

export interface TokenClaims {
    email: string;
    role: string;
    employeeId:string,
    grantedPermissions: GrantedPermissions;
    iat: number;
    exp: number;
  }

export const DASHBOARD = 'dashboard';

export const CREATE_EMPLOYEE = 'employee_details_tab.create';
export const EDIT_EMPLOYEE = 'employee_details_tab.update';
export const GET_EMPLOYEE_LIST = 'employee_details_tab.fetch';
export const DELETE_EMPLOYEE = 'employee_details_tab.delete';

export const PERMISSIONS = {
  ADMIN_DASHBOARD: "grantedPermissions.dashboard.Admin",
  HR_DASHBOARD: "grantedPermissions.dashboard.Hr",
  EMPLOYEE_DASHBOARD: "grantedPermissions.dashboard.Employee"
};

export const appPermissions = {
  EMPLOYEE_DETAILS_TAB: "employee_details_tab.active"
};

export const MENU_PERMISSIONS = ["canView", "canAdd", "canEdit", "canDelete"] as const;
