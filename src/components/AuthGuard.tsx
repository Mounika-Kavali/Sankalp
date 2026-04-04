/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentType, useEffect } from "react";
import { MsalAuthenticationTemplate, useMsal } from "@azure/msal-react";
import { InteractionType } from "@azure/msal-browser";
import { useNavigate } from "react-router-dom";
import { getItemFromStorage } from "../utils/browserStorage";
import * as Constant from "../constants/key-names";
import isTokenExpired from "../utils/auth";

type AuthGuardProps = {
  readonly Component: ComponentType<any>;
};
function AuthGuard({ Component }: AuthGuardProps) {
  const { accounts, instance } = useMsal();
  const token = getItemFromStorage(Constant?.JWT_TOKEN);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      if ((!accounts.length && !token) || (token && isTokenExpired(token))) {
        navigate('/');
      }
    };
    checkAuth();
  }, [accounts, instance, token]);

  return (
    <MsalAuthenticationTemplate
      interactionType={InteractionType.Redirect}
    >
      <Component />
    </MsalAuthenticationTemplate>
  );
}

export default AuthGuard;
