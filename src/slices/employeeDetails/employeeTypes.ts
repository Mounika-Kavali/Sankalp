import { IEmpsRelatedData } from '@/interfaces/employeeInterface';

export interface IEmployeeDetails {
  employeeId: string;
  salutation: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  dateOfBirth: string;
  displayName: string;
  gender: string;
  maritalStatus: string;
  bloodGroup: string;
  auth0id: string;
  employeeNumber: string;
  email: string;
  contactNo: string;
  alternateContactNo: string;
  residenceNumber: string;
  employeeTypeId: string;
  dateOfJoining: string;
  address: string;
  departmentId: string;
  isHeadOfDept: boolean;
  roleId: string;
  workLocationId: string;
  startDate: string;
  profileUrl: string;
  manager: string;
  managerId: string;
  department: string;
  designation: string;
  gradeName: string;
  workLocationName: string;
  [key: string]: string | undefined | boolean;
}

export function getDefaultState(): IEmployeeDetails {
  return {
    salutation: '',
    employeeId: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    displayName: '',
    gender: '',
    maritalStatus: '',
    bloodGroup: '',
    auth0id: '',
    employeeNumber: '',
    email: '',
    contactNo: '',
    alternateContactNo: '',
    residenceNumber: '',
    employeeTypeId: '',
    dateOfJoining: '',
    address: '',
    departmentId: '',
    isHeadOfDept: false,
    roleId: '',
    workLocationId: '',
    startDate: '',
    profileUrl: '',
    manager: '',
    managerId: '',
    department: '',
    designation: '',
    gradeName: '',
    workLocationName: ''
  };
}

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface EmployeeDetailsState {
  loading: LoadingState;
  data: IEmployeeDetails;
  allEmployee: IEmployeeDetails[];
  empRelatedData: IEmpsRelatedData;
  error: string | null;
}
