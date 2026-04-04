export interface RoleMenu {
  roleId: string;
  menuId: string;
  menuName?: string;
  canView: boolean;
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface CompetencyProficiencyMap {
  comProMapId: string;
  competencyName: string;
  competencyId: string;
  proficiencyName: string;
  proficiencyId: string;
}

export interface UserDetails {
  employeeId: string;
  salutation: string;
  firstName: string;
  lastName: string;
  department: string;
  employeeTypeId: string;
  grade: string;
  designationName: string;
  designationId: string;
  desgCode: string;
  email: string;
  departmentId: string | null;
  departmentName?: string | null;
  isHeadOfDept: boolean | null;
  manager: string | null;
  managerId: string | null;
  roleId: string;
  roleType: string;
  roleMenus: RoleMenu[];
  competencyDetails: CompetencyProficiencyMap[];
}

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface UserDetailsState {
  loading: LoadingState;
  data: UserDetails | null;
  error: string | null;
}
