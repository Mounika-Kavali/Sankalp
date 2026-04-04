import { AxiosResponse } from 'axios';
import httpService from '../services/httpService';
import { ERROR_MESSAGES, ContentType } from '../constants/messages';

export const downloadFile = async (input: string | Blob, fileName: string): Promise<void> => {
  try {
    let blob: Blob;
    if (typeof input === 'string') {
      // If input is a URL, fetch the Blob data from the URL
      const response: AxiosResponse<Blob> = await httpService.get(input, {
        responseType: 'blob'
      });
      blob = response.data;
    } else {
      // If input is a Blob object, use it directly
      blob = input;
    }

    // Create a URL for the Blob and trigger download
    const documentUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = documentUrl;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(documentUrl); // Clean up the object URL
  } catch (error) {
    console.error('downloadFile error:', error);
    throw new Error(ERROR_MESSAGES.DOWNLOAD("file"));
  }
};

export const uploadFile = async (file: File, inputURL: string)
: Promise<AxiosResponse<Blob>> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    // Upload the file and return the response
    const response: AxiosResponse<Blob> = await httpService.post(
      inputURL,
      formData,
      {
        headers: {
          'Content-Type': ContentType.MultipartFormData
        },
        responseType: 'blob'
      }
    );
    return response;
  } catch (error) {
    throw new Error(ERROR_MESSAGES.UPLOAD("file"));
  }
};

// Upload Document (POST)
export const uploadDocument = async (
  baseUrl: string,
  formData: FormData
): Promise<AxiosResponse<Blob>> => {
  try {
    const response = await httpService.post(baseUrl, formData, {
      headers: {
        "Content-Type": ContentType.MultipartFormData
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(ERROR_MESSAGES.UPLOAD("document or image file"));
  }
};

export const fetchDocuments = async (baseUrl: string) => {
  try {
    const response = await httpService.get(baseUrl);
    return response;
  } catch (error) {
    throw new Error(ERROR_MESSAGES.FETCH("document"));
  }
};
