import { decodeJwt } from "jose";

const isTokenExpired = (token: string | null): boolean => {
  if (!token) return true;
  const decodedToken = decodeJwt(token);
  const { exp } = decodedToken;
  return !exp || exp < Math.floor(Date.now() / 1000);
};

export default isTokenExpired;
