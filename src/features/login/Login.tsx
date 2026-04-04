import { SxProps, Theme } from '@mui/material';
import { useLogin } from './auth.hooks';
import LoadingButton from '@/common/loaders/buttonLoader/LoadingButton'; // Import your custom component

const buttonStyle: SxProps<Theme> = {
  marginBottom: 2,
  width: '30%',
  minWidth: '120px'
};

function Login() {
  // 1. Destructure the loading state from your hook
  const { loginHandler, isLoading } = useLogin();

  return (
    // 2. Use LoadingButton and pass the isLoading state to the `loading` prop
    <LoadingButton
      loading={isLoading}
      variant="contained"
      color="primary"
      sx={buttonStyle}
      onClick={loginHandler}
    >
      Log in
    </LoadingButton>
  );
}

export default Login;
