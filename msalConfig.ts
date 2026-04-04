import { Configuration, PublicClientApplication } from "@azure/msal-browser";

const { VITE_AZURE_CLIENT_ID, VITE_AZURE_TENNANT_ID, VITE_AZURE_REDIRECT_URL } = import.meta.env;

export const msalConfig: Configuration = {
  auth: {
    clientId: VITE_AZURE_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${VITE_AZURE_TENNANT_ID}`,
    redirectUri: VITE_AZURE_REDIRECT_URL,
    navigateToLoginRequestUrl: true
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false
  }
};

export const loginRequest = {
  scopes: ["openid", "profile", "email"]
};

export const msalInstance = new PublicClientApplication(msalConfig);

// Create a promise that resolves when MSAL is initialized
export const msalInitPromise = msalInstance.initialize().catch((error) => {
  console.error("MSAL Initialization Failed:", error);
  throw error;
});

// Helper function to ensure MSAL is initialized before using it
export const ensureMsalInitialized = async () => {
  try {
    await msalInitPromise;
    return true;
  } catch (error) {
    console.error("Failed to initialize MSAL:", error);
    throw error;
  }
};
