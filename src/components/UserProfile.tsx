import { useState, MouseEvent, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  Box, MenuItem, Tooltip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import Logout from '../features/login/Logout';
import { StyledMenu, StyledAvatar, StyledIconButton } from '@/styles/componentStyles/UserProfile.styles';
import iconsList from './icons/iconsList';

function UserProfile() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const userDetails = useSelector((state: RootState) => state.userDetails.data);
  const navigate = useNavigate();

  const { firstName, lastName } = useMemo(() => ({
    firstName: userDetails?.firstName || '',
    lastName: userDetails?.lastName || '',
    roleName: userDetails?.roleType || ''
  }), [userDetails]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getCapitalizedInitials = (fname: string, lname: string): string => {
    if (fname && lname) {
      return `${fname.charAt(0).toUpperCase()}${lname.charAt(0).toUpperCase()}`;
    }
    return '';
  };

  const initials = getCapitalizedInitials(firstName, lastName);

  return (
    <Box sx={{ paddingRight: '2%' }}>
      <Tooltip title="Profile">
        <StyledIconButton
          onClick={handleClick}
          size="small"
          aria-controls={anchorEl ? 'account-menu' : undefined}
          aria-haspopup="true"
          sx={{
            '&:focus': {
              outline: 'none',
              border: 'none'
            },
            gap: 'none'
          }}
        >
          <StyledAvatar>{initials}</StyledAvatar>
          <Box sx={{ ml: 1, display: 'flex', alignItems: 'center' }}>
            <iconsList.downArrow sx={{ ml: 0 }} />
          </Box>
        </StyledIconButton>
      </Tooltip>

      <StyledMenu
        id="account-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        sx={{
          marginTop: '-0.8%'
        }}
      >
        <Box sx={{
          ml: 1, display: 'flex', alignItems: 'center', pl: '5px'
        }}
        >
          <iconsList.viewProfileIcon sx={{ ml: 0 }} />
          <MenuItem onClick={() => {
            navigate('/me');
            handleClose();
          }}
          >
            View Profile
          </MenuItem>
        </Box>
        <Box sx={{
          ml: 1, display: 'flex', alignItems: 'center', pl: '5px'
        }}
        >
          <iconsList.logoutIcon sx={{ ml: 0 }} />
          <MenuItem onClick={handleClose}>
            <Logout />
          </MenuItem>
        </Box>
      </StyledMenu>
    </Box>
  );
}

export default UserProfile;
