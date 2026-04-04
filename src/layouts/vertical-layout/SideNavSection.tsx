import { Stack } from "@mui/material";
import React from "react";
import SideNavItem from "./SideNavItem";
import { IMenuItem } from "@/interfaces/menuInterface";

interface SideNavSectionProps {
  items: IMenuItem[];
  pathname: string;
  onTabClick: (_tabId: string) => void;
  activeTab: string | null;
}
const renderNavItems = ({
  depth = 0,
  items,
  pathname = "",
  onTabClick
}: {
  depth?: number;
  items: IMenuItem[];
  pathname?: string;
  onTabClick: (_tabId: string) => void;
}): React.JSX.Element[] => items.flatMap((item) => {
  const checkPath = !!(item.path && pathname);
  const exactMatch = checkPath ? pathname === item.path : false;
  const isAncestorOfCurrentPage = checkPath
    ? pathname.startsWith(`${item.path}/`)
    : false;
  const isActive = exactMatch || isAncestorOfCurrentPage;

  const currentItem = (
    <SideNavItem
      active={isActive}
      depth={depth}
      disabled={item.disabled}
      external={item.external}
      icon={item.icon}
      key={item.title}
      label={item.label}
      path={item.path}
      title={item.title}
      onTabClick={onTabClick}
      tabId={item.title}
      baseXsFontSize="0.5em"
    />
  );
  if (item.children && item.children.length > 0) {
    return [
      currentItem,
      ...renderNavItems({
        depth: depth + 1,
        items: item.children,
        pathname,
        onTabClick
      })
    ];
  }

  return [currentItem];
});

function SideNavSection(props: Readonly<SideNavSectionProps>) {
  const {
    items = [],
    pathname,
    onTabClick
  } = props;

  return (
    <Stack
      component="ul"
      spacing={2}
      sx={{
        listStyle: "none",
        m: 0,
        pl: 1
      }}
    >
      {renderNavItems({
        items,
        pathname,
        onTabClick
      })}
    </Stack>
  );
}

export default SideNavSection;
