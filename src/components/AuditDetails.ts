/* eslint-disable no-console */
import axios from 'axios';

interface IpResponse {
  ip: string;
}

interface AuditData {
  modifiedBy: string;
  modifiedDate: Date;
  modifiedIp: string;
  createdBy?: string;
  createdDate?: Date;
  createdIp?: string;
}

const getIpAddress = async (): Promise<string> => {
  try {
    const { data } = await axios.get<IpResponse>('https://api.ipify.org?format=json', { withCredentials: false });
    return data.ip;
  } catch (error) {
    console.error('Failed to fetch IP address from api.ipify.org:', error);
    return '0.0.0.0'; // Fallback IP
  }
};

async function AuditDetails(
  employeeId: string | undefined,
  isEdit = false
): Promise<AuditData> {
  const ipAddress = await getIpAddress();

  if (!employeeId) {
    return {
      modifiedBy: '',
      modifiedDate: new Date(0), // Use a default Date object
      modifiedIp: ipAddress,
      createdBy: '',
      createdDate: new Date(0),
      createdIp: ''
    };
  }
  const auditData: AuditData = {
    modifiedBy: employeeId,
    modifiedDate: new Date(),
    modifiedIp: ipAddress,
    ...(isEdit ? {} : {
      createdBy: employeeId,
      createdDate: new Date(),
      createdIp: ipAddress
    })
  };

  return auditData;
}

export default AuditDetails;
