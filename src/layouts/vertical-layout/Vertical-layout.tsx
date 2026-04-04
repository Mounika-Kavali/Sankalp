import { useState, useCallback, useEffect } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import SideNav from "./SideNav";
import { INavSection } from "@/interfaces/menuInterface";

interface VerticalLayoutProps {
  sections: INavSection[];
  setIsExpanded: (_expanded: boolean | ((_prev: boolean) => boolean)) => void;
}

function VerticalLayout({
  sections,
  setIsExpanded
}: Readonly<VerticalLayoutProps>) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleTabClick = useCallback(
    (tabId: string) => {
      setActiveTab((prevActiveTab) => {
        if (prevActiveTab === tabId) {
          setIsExpanded((prev) => !prev);
          return prevActiveTab;
        }
        return tabId;
      });
    },
    [setIsExpanded]
  );

  useEffect(() => {
    setIsExpanded(!isSmallScreen);
  }, [isSmallScreen, setIsExpanded]);

  if (!sections) {
    return null;
  }

  return (
    <SideNav
      sections={sections}
      onTabClick={handleTabClick}
      activeTab={activeTab}
    />
  );
}

export default VerticalLayout;
