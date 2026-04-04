import { SxProps, Theme } from '@mui/material/styles';
import { BREADCRUMB_LINK_ACTIVE_COLOR, BREADCRUMB_LINK_COLOR, BREADCRUMB_LINK_TEXT_DECORATION } from './layout.constants';

export const stackStyle: SxProps<Theme> = {
  display: 'flex'
};

export const pagesLabelStyle = (fontSize: string): SxProps<Theme> => ({
  color: BREADCRUMB_LINK_COLOR,
  fontSize,
  fontWeight: '600',
  letterSpacing: '1px'
});

export const separatorStyle = (fontSize: string): SxProps<Theme> => ({
  color: BREADCRUMB_LINK_COLOR,
  fontSize
});

export const linkActiveStyle = (fontSize: string): SxProps<Theme> => ({
  color: BREADCRUMB_LINK_ACTIVE_COLOR,
  fontSize,
  fontWeight: '600',
  letterSpacing: '0.5px'
});

export const linkStyle = (fontSize: string): SxProps<Theme> => ({
  color: BREADCRUMB_LINK_COLOR,
  fontSize,
  fontWeight: '600',
  letterSpacing: '0.5px',
  cursor: 'pointer',
  textDecoration: BREADCRUMB_LINK_TEXT_DECORATION,
  transition: 'color 0.2s ease-in-out',
  '&:hover': {
    color: BREADCRUMB_LINK_ACTIVE_COLOR
  }
});

export const buttonBaseStyle: SxProps<Theme> = {
  alignItems: "center",
  borderRadius: 5,
  pl: "10px",
  pr: "10px",
  py: "6px",
  width: "100%"
};

export const iconStyle: SxProps<Theme> = {
  alignItems: "center",
  color: "secondary.dark"
};

export const sideNavPaperStyles = (theme: Theme) => ({
  backgroundColor: "primary.main",
  borderRightColor: "background.paper",
  width: "10vw",
  height: "98vh",
  transition: "width 0.6s",
  margin: "0.5vh 0.5vw",
  borderRadius: "14px",
  border: "0.1px solid transparent",
  boxShadow: `0 0 0.1px ${theme.palette.primary.main}`
});

export const sideNavLogoContainerStyles = {
  p: 1
};

export const sideNavLogoLinkStyles = {
  lineHeight: 0,
  background: "white",
  padding: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "12px",
  height: "100%"
};

export const sideNavImageStyles = {
  width: 80,
  height: 30,
  display: 'block'
};

export const sideNavNavigationStyles = {
  flexGrow: 1,
  px: 1,
  marginTop: "20px",
  p: 0
};

export const appLayoutContainerStyles = {
  margin: 0,
  display: "flex",
  flexDirection: "row",
  justifyContent: 'flex-start',
  minHeight: "100vh",
  width: '100vw'
};

export const appLayoutSidebarStyles = (backgroundColor = '#F2FBFF') => ({
  width: '10vw',
  backgroundColor,
  minHeight: '100vh',
  margin: 0
});

export const contentWrapperStyles = {
  display: "flex",
  flexDirection: "column",
  justifyContent: 'space-evenly',
  width: "90vw",
  minHeight: "100vh",
  margin: 0
};

export const mainContentAreaStyles = (backgroundColor = "#F2FBFF") => ({
  // ml: 2,
  // mr: 2,
  p: 4,
  pt: 0,
  backgroundColor,
  flexGrow: 1,
  overflowY: 'auto'
});

export const drawerPaperSx = (height: string) => ({
  backgroundColor: "white",
  borderBottomColor: "background.paper",
  borderBottomStyle: "solid",
  width: "88vw",
  height,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: 'center',
  boxShadow: "0px 3.5px 5.5px 0px rgba(0, 0, 0, 0.1)",
  ml: '11vw',
  mt: '0.5vh',
  borderRadius: '12px',
  overflow: "visible"
});

export const breadcrumbStackSx = {
  width: "50%",
  height: "fit-content",
  justifyContent: "center",
  alignItems: "left",
  marginLeft: '2%'
};

export const iconStackSx = {
  width: "19%",
  height: "100%",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "flex-end"
};

export const iconButtonSx = {
  mr: 2,
  outline: 'none',
  color: '#092455',
  height: '90%',
  border: 'none',
  '&:focus': {
    outline: 'none',
    border: 'none'
  }
};
