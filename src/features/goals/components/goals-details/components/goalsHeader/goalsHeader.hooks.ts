import { useState } from "react";
import { useAppSelector } from "@/store";
import useAppNavigation from "@/hooks/useAppNavigation";
import { getItemFromStorage } from "@/utils/browserStorage";
import { EMPLOYEEID } from "@/constants/key-names";
import { selectSelectedAppraisalData } from "@/slices/appraisal/appraisalSelectors";

const useGoalsHeaderLogic = () => {
  const { currentPath } = useAppNavigation();
  const isEmployeeAppraisalForm = currentPath.includes('/employee_goal_form/');
  const isSharedEmployeeAppraisalForm = currentPath.includes('/shared_employee_goal_form/');
  const empSelectedAppraisalData = useAppSelector(selectSelectedAppraisalData);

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
