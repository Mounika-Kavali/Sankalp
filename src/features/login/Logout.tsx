import { Button, SxProps, Theme } from '@mui/material';
import { useLogout } from './auth.hooks';

const logoutButtonStyles: SxProps<Theme> = {
  padding: '0px',
  color: 'primary.main',
  textTransform: 'none',
  fontWeight: 'bold',
  backgroundColor: 'transparent',
  '&:hover': {
    backgroundColor: 'transparent'
  }
};

function Logout() {
  const { handleLogout } = useLogout();

  return (
    <Button sx={logoutButtonStyles} onClick={handleLogout}>
      Log Out
    </Button>
  );
}

export default Logout;
