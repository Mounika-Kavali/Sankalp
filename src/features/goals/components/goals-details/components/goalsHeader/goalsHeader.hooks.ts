import { useState } from "react";
import { useSelector } from "react-redux";
import useAppNavigation from "@/hooks/useAppNavigation";
import { RootState } from "@/store";
import { getItemFromStorage } from "@/utils/browserStorage";
import { EMPLOYEEID } from "@/constants/key-names";

const useGoalsHeaderLogic = () => {
  const { currentPath } = useAppNavigation();
  const isEmployeeAppraisalForm = currentPath.includes('/employee_goal_form/');
  const isSharedEmployeeAppraisalForm = currentPath.includes('/shared_employee_goal_form/');
  const empSelectedAppraisalData = useSelector((state: RootState) => state
    .appraisal.empSelectedAppraisalData);

  const employeeId = getItemFromStorage(EMPLOYEEID);
  const isMainAppraiser = empSelectedAppraisalData?.assignedTo === employeeId;
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleShareAppraisalModal = () => {
    setIsShareModalOpen((prev) => !prev);
  };

  const info = {
    'Employee: ': `${empSelectedAppraisalData?.firstName ?? ''} ${empSelectedAppraisalData?.lastName ?? ''}`,
    'Manager: ': `${empSelectedAppraisalData?.appraiser ?? ''}`,
    'Grade: ': `${empSelectedAppraisalData?.gradeName ?? ''} - ${empSelectedAppraisalData?.designation ?? ''}`,
    'Status: ': `${empSelectedAppraisalData?.appraisalStatusName ?? ''}`
  };

  return {
    isEmployeeAppraisalForm,
    isSharedEmployeeAppraisalForm,
    empSelectedAppraisalData,
    isMainAppraiser,
    isShareModalOpen,
    handleShareAppraisalModal,
    info
  };
};

export default useGoalsHeaderLogic;
