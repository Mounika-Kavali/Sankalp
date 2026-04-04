import { getItemFromStorage } from "./browserStorage";
import * as CONSTANTS from "../constants/key-names";

function authHeader() {
  // return authorization header with jwt token
  const currentToken = getItemFromStorage(CONSTANTS.JWT_TOKEN);
  if (currentToken) {
    return { Authorization: `Bearer ${currentToken}` };
  }
  return {};
}

export default authHeader;
