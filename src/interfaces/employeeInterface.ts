export interface IEmployeeData{
  employeeId: string;
  salutation: string;
  firstName: string;
  lastName: string;
  fullName: string;
  displayName: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  maritalStatus: string;
  bloodGroup: string;
  auth0id: string;
  employeeNumber?: string;
  contactNo: string;
  email: string;
  dateOfJoining?: string;
  departmentId: string;
  designationId: string;
  gradeId: string;
  workLocationId: string;
  roleId:string;
  startDate: Date;
  isHeadOfDept: boolean
  employeeTypeId:string;
  createdBy: string;
  createdIp: string;
  modifiedBy: string;
  modifiedIp: string;
}

export interface ICreateEmployeeData extends Omit<IEmployeeData, 'employeeId'| 'fullName' | 'auth0id'> {}
export interface IUpdateEmployeeData extends Omit<IEmployeeData, 'createdBy' | 'createdIp' | 'fullName' | 'auth0id'> {}

export interface IGetGradeData {
  gradeId: string;
  gradeName: string;
}

export interface IGetDesignationData {
  designationId: string;
  designationName: string;
  totalCount: string;
}

export interface IEmpsRelatedData {
    departmentsList: {
      departmentId: string;
      departmentName: string;
      designations: IGetDesignationData[];
    }[];
    designationGradesList: {
      designationId: string;
      designationName: string;
      grades: IGetGradeData[];
    }[];
    empTypesList: {
        employeeTypeId: string;
        empTypeName: string;
    }[];
    locationsList: {
      workLocationId: string;
      workLocationName: string;
    }[];
    roleTypesList: {
        roleId: string;
        roleName: string;
    }[];
  }
