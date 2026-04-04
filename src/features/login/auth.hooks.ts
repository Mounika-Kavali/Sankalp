import { useState, useEffect } from 'react'; // 1. Import useState
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useMsal } from '@azure/msal-react';
import { decodeJwt } from 'jose';
import { ensureMsalInitialized } from '../../../msalConfig';
import { AppDispatch } from '@/store';
import { authTokenAction } from '@/slices/auth/authActions';
import { fetchUserDetailsAction } from '@/slices/userDetails';
import {
  clearStorage,
  deleteCookie,
  getItemFromStorage,
  setItemInStorage
} from '@/utils/browserStorage';
import * as STORAGE_KEYS from '@/constants/key-names';
import useToaster from '@/hooks/useToaster';
import isTokenExpired from '@/utils/auth';
import { performFullLogout } from '@/utils/msalUtils';
import { TokenClaims, MSAL_LOGIN_SCOPES } from './auth.types';

export const useLogin = () => {
  const { instance, accounts } = useMsal();
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();
  const { showToast } = useToaster();
  const isAuthenticated = accounts.length > 0;

  // 2. Create the loading state
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = getItemFromStorage(STORAGE_KEYS.JWT_TOKEN);
    const isTokenValid = token && !isTokenExpired(token);
    if (isAuthenticated && isTokenValid) {
      navigate('/dashboard');
    }
  }, [accounts, navigate, isAuthenticated]);

  const loginHandler = async () => {
    // 3. Set loading to true when the handler starts
    setIsLoading(true);
    try {
      await ensureMsalInitialized();
      const loginResponse = await instance.loginPopup({ scopes: MSAL_LOGIN_SCOPES });
      await dispatch(authTokenAction(loginResponse.idToken)).unwrap();

      const jwtToken = getItemFromStorage(STORAGE_KEYS.JWT_TOKEN);
      if (!jwtToken) {
        throw new Error('Failed to retrieve JWT token after authentication.');
      }

      const decodedToken = decodeJwt<TokenClaims>(jwtToken);
      setItemInStorage(STORAGE_KEYS.EMAIL, decodedToken.email);
      setItemInStorage(STORAGE_KEYS.EMPLOYEEID, decodedToken.employeeId);

      if (decodedToken.employeeId) {
        dispatch(fetchUserDetailsAction(decodedToken.employeeId));
      }
      navigate('/dashboard');
    } catch (error) {
      await instance.logout({ onRedirectNavigate: () => false });
      deleteCookie(STORAGE_KEYS.JWT_TOKEN);
      clearStorage();
      const errorMessage = (error as Error)?.message || 'An unknown login error occurred.';
      showToast(errorMessage, 'error');
    } finally {
      // 4. Always set loading to false when the process finishes
      setIsLoading(false);
    }
  };

  // 5. Return isLoading along with the handler
  return { loginHandler, isLoading };
};

// --- No changes needed for useLogout ---
export const useLogout = () => {
  const { instance } = useMsal();

  const handleLogout = async () => {
    await performFullLogout(instance);
  };

  return { handleLogout };
};
