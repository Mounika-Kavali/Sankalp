import React from "react";
import { Stack } from "@mui/material";
import TopNavItem from "./TopNavItem";
import { IMenuItem } from "@/interfaces/menuInterface";

interface TopNavSectionProps {
  items: IMenuItem[];
  pathname: string;
}

const reduceChildRoutes = ({
  acc,
  depth,
  item,
  pathname
}: {
  acc: React.JSX.Element[];
  depth: number;
  item: IMenuItem;
  pathname: string;
}): Array<React.JSX.Element> => {
  const exactMatch = item.path ? pathname === item.path : false;
  const isAncestorOfCurrentPage = item.path ? pathname.startsWith(`${item.path}/`) : false;

  const childrenMatch = item.children?.some(
    (child) => (child.path ? pathname === child.path || pathname.startsWith(`${child.path}/`) : false)
  ) ?? false;

  const isActive = exactMatch || isAncestorOfCurrentPage || childrenMatch;

  acc.push(
    <TopNavItem
      active={isActive}
      depth={depth}
      disabled={item.disabled}
      external={item.external}
      icon={item.icon}
      key={item.id}
      label={item.label}
      path={item.path}
      title={item.title}
      open={isActive && !exactMatch}
    />
  );

  if (item.children && (isActive || childrenMatch)) {
    item.children.forEach((childItem) => reduceChildRoutes({
      acc,
      depth: depth + 1,
      item: childItem,
      pathname
    }));
  }

  return acc;
};

const renderItems = ({
  depth = 0,
  items,
  pathname
}: {
  depth?: number;
  items: IMenuItem[];
  pathname: string;
}): React.JSX.Element[] => items.reduce(
  (acc: React.JSX.Element[], item) => reduceChildRoutes({
    acc,
    depth,
    item,
    pathname
  }),
  []
);

function TopNavSection(props: Readonly<TopNavSectionProps>) {
  const { items = [], pathname } = props;
  return (
    <Stack
      component="ul"
      direction="row"
      spacing={3}
      sx={{
        listStyle: "none",
        m: 0,
        p: 0
      }}
    >
      {renderItems({ items, pathname })}
    </Stack>
  );
}

export default TopNavSection;
