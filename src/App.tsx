/* eslint-disable no-console */
import { useEffect, useState } from "react";
import { useRoutes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useMsal } from "@azure/msal-react";
import { CircularProgress, Box } from "@mui/material";
import routes from "./routes/Routes";
import { AppDispatch, RootState } from "./store";
import { getItemFromStorage } from "./utils/browserStorage";
import * as CONSTANTS from "./constants/key-names";
import isTokenExpired from "./utils/auth";
import { fetchUserDetailsAction } from "@/slices/userDetails";
import { fetchEmpsRelatedDataAction } from "@/slices/employeeDetails";

function App() {
  const elements = useRoutes(routes);
  const { accounts } = useMsal();
  const [isInitialized, setIsInitialized] = useState(false);
  const userDetails = useSelector((state: RootState) => state.userDetails.data);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const initializeUserData = async () => {
      try {
        const token = getItemFromStorage(CONSTANTS.JWT_TOKEN);
        const employeeId = getItemFromStorage(CONSTANTS.EMPLOYEEID);
        const isTokenValid = token && !isTokenExpired(token);
        if (isTokenValid && employeeId) {
          dispatch(fetchUserDetailsAction(employeeId));
          dispatch(fetchEmpsRelatedDataAction());
        }
        setIsInitialized(true);
      } catch (error) {
        console.log(`Error : ${error}}`);
        setIsInitialized(true);
      }
    };

    initializeUserData();
  }, [dispatch]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (!userDetails && accounts.length > 0) {
          const token = getItemFromStorage(CONSTANTS.JWT_TOKEN);
          const employeeId = getItemFromStorage(CONSTANTS.EMPLOYEEID);
          const isTokenValid = token && !isTokenExpired(token);

          if (isTokenValid && employeeId) {
            dispatch(fetchUserDetailsAction(employeeId));
            dispatch(fetchEmpsRelatedDataAction());
          }
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error fetching user entire details:', error);
      }
    };

    fetchUserData();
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
