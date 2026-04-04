import { useEffect, useState } from "react";
import { useRoutes } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { CircularProgress, Box } from "@mui/material";
import routes from "./routes/Routes";
import { useAppDispatch, useAppSelector } from "./store";
import { getItemFromStorage } from "./utils/browserStorage";
import * as CONSTANTS from "./constants/key-names";
import isTokenExpired from "./utils/auth";
import { fetchUserDetailsAction } from "@/slices/userDetails";
import { fetchEmpsRelatedDataAction } from "@/slices/employeeDetails";
import { selectUserData } from "@/slices/userDetails/userDetailsSelectors";

function App() {
  const elements = useRoutes(routes);
  const { accounts } = useMsal();
  const [isInitialized, setIsInitialized] = useState(false);
  const userDetails = useAppSelector(selectUserData);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const initializeUserData = async () => {
      try {
        const token = getItemFromStorage(CONSTANTS.JWT_TOKEN);
        const employeeId = getItemFromStorage(CONSTANTS.EMPLOYEEID);
        const isTokenValid = token && !isTokenExpired(token);
        if (isTokenValid && employeeId && !userDetails) {
          dispatch(fetchUserDetailsAction(employeeId));
          dispatch(fetchEmpsRelatedDataAction());
        }
      } catch (error) {
        console.error('Error initializing user data:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeUserData();
  }, [accounts, dispatch, userDetails]);

  if (!isInitialized) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }
  return elements;
}

export default App;
