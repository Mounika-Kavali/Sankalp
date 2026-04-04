import React, {
  useCallback, useEffect, useMemo, useState
} from "react";
import { useDispatch } from "react-redux";
import { fetchEmpDetailsByIdAction } from "@/slices/employeeDetails";
import { AppDispatch, useAppSelector } from "@/store";
import { getItemFromStorage } from "@/utils/browserStorage";
import { EMPLOYEEID } from "@/constants/key-names";
import { ContactDetailsDisplay, PersonalDetailsDisplay } from "./profile.types";
import createLogger from "@/utils/logger";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES, TOAST_MESSAGES } from "./profile.constants";
import { employeeDetailsAPI } from "@/constants/APIs";
import httpService from "@/services/httpService";
import { showToast } from "@/slices/toaster/toasterSlice";
import { ToasterReduxType } from "@/constants/enum";
import {
  selectCurrentEmployeeData,
  selectEmployeeDetailsLoading
} from "@/slices/employeeDetails/employeeSelectors";

interface UseProfileIndexDataResult {
  isLoading: boolean;
  personalDetails: PersonalDetailsDisplay;
  contactDetails: ContactDetailsDisplay;
}

interface UseProfileImageResult {
  uploadedImageUrl: string;
  handleImageUpload: (_e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
}

export const useProfileData = (): UseProfileIndexDataResult => {
  const dispatch: AppDispatch = useDispatch();
  const logger = createLogger("PROFILE_DATA_HOOK");
  const empDetails = useAppSelector(selectCurrentEmployeeData);
  const isLoading = useAppSelector(selectEmployeeDetailsLoading);

  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        const employeeId = getItemFromStorage(EMPLOYEEID);
        if (employeeId) {
          await dispatch(fetchEmpDetailsByIdAction(employeeId));
        } else {
          logger.warn('Employee ID not found.');
          dispatch(showToast({
            message: 'Unable to load profile data. Please try again.',
            type: ToasterReduxType.ERROR
          }));
        }
      } catch (error) {
        logger.error('Failed to fetch employee details:', error);
        dispatch(showToast({
          message: 'Failed to load profile details due to an error.',
          type: ToasterReduxType.ERROR
        }));
      }
    };
    fetchEmployeeData();
  }, [dispatch]);

  const personalDetails: PersonalDetailsDisplay = useMemo(() => ({
    "FIRST NAME": empDetails?.firstName,
    "LAST NAME": empDetails?.lastName,
    "DISPLAY NAME": empDetails?.displayName,
    "BLOOD GROUP": empDetails?.bloodGroup,
    GENDER: empDetails?.gender,
    "DATE OF BIRTH": empDetails?.dateOfBirth ? new Date(empDetails.dateOfBirth).toLocaleDateString('en-GB') : '',
    "MARITAL STATUS": empDetails?.maritalStatus
  }), [empDetails]);

  const contactDetails: ContactDetailsDisplay = useMemo(() => ({
    "ALTERNATE CONTACT NUMBER": empDetails?.alternateContactNo,
    "CONTACT NUMBER": empDetails?.contactNo,
    ADDRESS: empDetails?.address
  }), [empDetails]);

  return {
    isLoading,
    personalDetails,
    contactDetails
  };
};

export const useProfileImage = (): UseProfileImageResult => {
  const dispatch: AppDispatch = useDispatch();
  const empDetails = useAppSelector(selectCurrentEmployeeData);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("");
  const employeeId = getItemFromStorage(EMPLOYEEID);
  const logger = createLogger("PROFILE_IMAGE_HOOK");

  const validateFileType = useCallback((file: File): boolean => ALLOWED_IMAGE_TYPES
    .includes(file.type), []);

  const validateFileSize = useCallback((file: File): boolean => file.size
  <= MAX_IMAGE_SIZE_BYTES, []);

  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const formData = new FormData();
    const file = e.target.files?.[0];

    if (!file) return;

    if (!validateFileType(file)) {
      dispatch(showToast({
        message: TOAST_MESSAGES.INVALID_FILE_TYPE,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    if (!validateFileSize(file)) {
      dispatch(showToast({
        message: TOAST_MESSAGES.FILE_SIZE_EXCEEDS_LIMIT,
        type: ToasterReduxType.ERROR
      }));
      return;
    }

    formData.append("file", file);
    const uploadImgRoute = `${employeeDetailsAPI}/profileImg/${employeeId}`;

    try {
      const profileUpdated = await httpService.post(uploadImgRoute, formData, {
        headers: {
          'Content-Type': file.type
        }
      });

      if (profileUpdated) {
        const imageUrl = URL.createObjectURL(file);
        setUploadedImageUrl(imageUrl);
        dispatch(showToast({
          message: TOAST_MESSAGES.PROFILE_PHOTO_UPDATED_SUCCESS,
          type: ToasterReduxType.SUCCESS
        }));
      }
    } catch (error) {
      logger.error('Error uploading profile photo:', error);
      dispatch(showToast({
        message: TOAST_MESSAGES.FAILED_TO_UPLOAD_PHOTO,
        type: ToasterReduxType.ERROR
      }));
    }
  }, [employeeId, validateFileType, validateFileSize, dispatch]);

  useEffect(() => {
    const fetchImageFromS3 = async () => {
      if (!empDetails?.profileUrl) {
        setUploadedImageUrl("");
        return;
      }

      try {
        const imageLinkResponse = await httpService.get(`${employeeDetailsAPI}/profileImg/${empDetails.profileUrl}`);
        if (imageLinkResponse?.data?.url) {
          setUploadedImageUrl(imageLinkResponse.data.url);
        } else {
          setUploadedImageUrl("");
          logger.warn('Received empty or invalid URL for profile image from S3.');
        }
      } catch (error) {
        logger.error('Error fetching profile image from S3:', error);
        setUploadedImageUrl("");
        dispatch(showToast({
          message: TOAST_MESSAGES.FAILED_TO_FETCH_PHOTO,
          type: ToasterReduxType.ERROR
        }));
      }
    };

    fetchImageFromS3();
  }, [empDetails?.profileUrl, dispatch]);

  return {
    uploadedImageUrl,
    handleImageUpload
  };
};
