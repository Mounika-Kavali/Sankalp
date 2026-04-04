// src/styles/UserProfileStyles.ts
import { styled } from '@mui/system';
import { Menu, Avatar, IconButton } from '@mui/material';

export const StyledMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    overflow: 'visible',
    marginTop: theme.spacing(1.5),
    '&::before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      top: 0,
      right: 14,
      width: 10,
      height: 10,
      backgroundColor: theme.palette.background.paper,
      transform: 'translateY(-50%) rotate(45deg)',
      zIndex: 0
    }
  }
}));

export const StyledAvatar = styled(Avatar)(() => ({
  width: 32,
  height: 32,
  backgroundColor: '#F5971E',
  padding: '4px',
  fontSize: '16px',
  fontWeight: 400
}));

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
  marginLeft: theme.spacing(2)
}));
