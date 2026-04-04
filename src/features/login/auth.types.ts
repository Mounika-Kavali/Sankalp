import { SxProps, Theme } from '@mui/material/styles';
import { CSSProperties } from 'react';

export interface TokenClaims {
  email: string;
  employeeId: string;
}

export type StyleObject = SxProps<Theme> | CSSProperties;
export type PageStyles = { [key: string]: StyleObject };
export const MSAL_LOGIN_SCOPES = ['openid', 'profile', 'email'];
