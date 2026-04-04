import { JWTPayload } from 'jose';

export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

export interface AuthState {
  loading: LoadingState;
  tokenData: JWTPayload | null;
  error: string | null;
}
