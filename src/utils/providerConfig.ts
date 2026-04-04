function callback() {
  // handle callback logic if any.
}

const {
  VITE_AUTH0_DOMAIN,
  VITE_AUTH0_CLIENT_ID,
  VITE_AUTH0_SCOPE,
  VITE_AUTH0_REDIRECT_URL
} = import.meta.env;

const providerConfig = {
  domain: VITE_AUTH0_DOMAIN,
  clientId: VITE_AUTH0_CLIENT_ID,
  onRedirectCallback: callback,
  authorizationParams: {
    scope: VITE_AUTH0_SCOPE,
    redirect_uri: VITE_AUTH0_REDIRECT_URL || window.location.origin
  }
};

export default providerConfig;
