import { JWTPayload } from 'jose';

export interface AuthState {
  loading: boolean;
  tokenData: JWTPayload | null;
  error: string | null;
}
