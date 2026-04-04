export const SUCCESS_MESSAGES = {
  CREATE: (entity: string) => `${entity} created successfully!`,
  UPDATE: (entity: string) => `${entity} updated successfully!`,
  DELETE: (entity: string) => `${entity} deleted successfully!`,
  SUBMIT: (entity: string) => `${entity} submitted successfully!`,
  SAVE: (entity: string) => `${entity} saved successfully!`,
  CANCEL: (entity: string) => `${entity} cancelled successfully!`,
  APPROVE: (entity: string) => `${entity} approved successfully!`,
  REJECT: (entity: string) => `${entity} rejected successfully!`,
  RESUBMIT: (entity: string) => `${entity} resubmitted successfully!`,
  ACCEPT: (entity: string) => `${entity} accepted successfully!`,
  SCHEDULE: (entity: string) => `${entity} scheduled successfully!`
};

export const ERROR_MESSAGES = {
  FETCH: (entity: string) => `Failed to fetch ${entity}. Please try again later.`,
  CREATE: (entity: string) => `Failed to create ${entity}. Please try again later.`,
  UPDATE: (entity: string) => `Failed to update ${entity}. Please try again later.`,
  DELETE: (entity: string) => `Failed to delete ${entity}. Please try again later.`,
  DOWNLOAD: (entity: string) => `Failed to download ${entity}. Please try once again.`,
  UPLOAD: (entity: string) => `Failed to upload ${entity}. Please try once again.`,
  VALIDATION_ERROR: (entity: string) => `${entity} validation failed. Please check the fields and try again.`,
  UNEXPECTED_ERROR: "An unexpected error occurred. Please try again.",
  AXIOS_ERROR: "A network or server error occurred. Please check your connection and try again.",
  REQUIRED_FIELD: (field: string) => `${field} is required.`,
  CANCEL: (field: string) => `Failed to cancel ${field}. Please try again later.`,
  APPROVE: (entity: string) => `Failed to approve ${entity}. Please try again later.`,
  REJECT: (entity: string) => `Failed to reject ${entity}. Please try again later.`,
  SUBMIT: (entity: string) => `Failed to submit ${entity}. Please try again later.`,
  RESUBMIT: (entity: string) => `Failed to resubmit ${entity}. Please try again later.`,
  ACCEPT: (entity: string) => `Failed to accept ${entity}. Please try again later.`,
  SCHEDULE: (entity: string) => `Failed to schedule ${entity}. Please try again later.`,
  SHARE: (entity: string) => `Failed to share ${entity}. Please try again later.`
};

export const ContentType = {
  MultipartFormData: "multipart/form-data"
};
