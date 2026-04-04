import { ReactNode } from "react";

export interface IMenuItem {
  id?: number;
  disabled?: boolean;
  external?: boolean;
  icon?: ReactNode;
  items?: IMenuItem[];
  label?: ReactNode;
  path?: string;
  title: string;
  children?: IMenuItem[];
}

export interface TableItem {
  key: string;
  value: string;
}

export interface INavSection {
  id: number;
  items: IMenuItem[];
  subheader?: string;
}

interface INavItemBaseProps {
  active: boolean;
  depth: number;
  disabled?: boolean;
  external?: boolean;
  icon: ReactNode;
  label: ReactNode;
  path?: string;
  title: string;
}

export interface ISideNavItemProps extends INavItemBaseProps {
  // eslint-disable-next-line no-unused-vars
  onTabClick: (tabId: string) => void;
  tabId: string;
  isExpanded: boolean;
}

export interface ITopNavItemProps extends INavItemBaseProps {
  open: boolean;
}
