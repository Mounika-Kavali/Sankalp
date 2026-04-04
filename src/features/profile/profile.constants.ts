export const PROFILE_DETAILS_HEADERS = ['Primary Details', 'Contact Details', 'Education', 'Experience'];

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/svg+xml'];
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024; // 5MB in bytes

export const TOAST_MESSAGES = {
  INVALID_FILE_TYPE: 'Please select a valid image file (JPEG, JPG, PNG, or SVG).',
  FILE_SIZE_EXCEEDS_LIMIT: `File size exceeds the maximum limit of ${MAX_IMAGE_SIZE_MB}MB.`,
  PROFILE_PHOTO_UPDATED_SUCCESS: 'Profile photo updated successfully.',
  FAILED_TO_UPLOAD_PHOTO: 'Failed to upload profile photo.',
  FAILED_TO_FETCH_PHOTO: 'Failed to fetch profile photo from S3.'
};

// src/components/DetailsComponent/DetailsComponent.constants.ts

export const FIELD_CLASSIFICATIONS = {
  CONTACT: 'contact',
  ADDRESS: 'address'
};

export const isContactField = (key: string): boolean => key.toLowerCase()
  .includes(FIELD_CLASSIFICATIONS.CONTACT);
export const isAddressField = (key: string): boolean => key.toLowerCase()
  .includes(FIELD_CLASSIFICATIONS.ADDRESS);
export const isRegularField = (key: string): boolean => !isContactField(key)
&& !isAddressField(key);
