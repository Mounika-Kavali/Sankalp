// SideNavItem.tsx
import {
  ListItemButton, ListItemIcon, ListItemText, Box
} from "@mui/material";
import React from "react";
import { Link } from 'react-router-dom';
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";

interface SideNavItemProps {
  active: boolean;
  depth: number;
  disabled?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
  label?: React.ReactNode;
  path?: string;
  title: string;
  onTabClick: (_tabId: string) => void;
  tabId: string;
  baseXsFontSize?: string;
}

function SideNavItem(props: Readonly<SideNavItemProps>) {
  const {
    icon,
    title,
    path,
    active,
    onTabClick,
    tabId,
    depth,
    external,
    baseXsFontSize = '0.85rem',
    ...other
  } = props;

  const responsiveFontSizes = useResponsiveFontSizes(baseXsFontSize);

  const handleItemClick = () => {
    if (tabId) {
      onTabClick(tabId);
    }
  };

  let Component: React.ElementType = 'button';
  const linkProps: { to?: string; href?: string; target?: string; rel?: string } = {};

  if (path) {
    if (external) {
      Component = 'a';
      linkProps.href = path;
      linkProps.target = '_blank';
      linkProps.rel = 'noopener noreferrer';
    } else {
      Component = Link;
      linkProps.to = path;
    }
  }

  return (
    <ListItemButton
      onClick={handleItemClick}
      component={Component}
      {...linkProps}
      sx={{
        justifyContent: "flex-start",
        paddingLeft: `${16 + depth * 16}px`,
        color: "white",
        transition: "background-color 0.3s ease, color 0.3s ease",
        borderRadius: "10px",
        width: '95%',
        "&:hover": {
          backgroundColor: "white",
          color: "#00346D",
          "& .MuiListItemIcon-root": {
            color: "#00346D"
          }
        },
        ...(active && {
          backgroundColor: "white",
          color: "#00346D",
          "& .MuiListItemIcon-root": {
            color: "#00346D"
          }
        })
      }}
      {...other}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1
        }}
      >
        {icon && (
          <ListItemIcon
            sx={{
              minWidth: "unset",
              color: "inherit"
            }}
          >
            {icon}
          </ListItemIcon>
        )}
        <ListItemText
          primary={title}
          primaryTypographyProps={{
            sx: {
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              fontSize: responsiveFontSizes

            }
          }}
        />
      </Box>
    </ListItemButton>
  );
}

export default SideNavItem;
