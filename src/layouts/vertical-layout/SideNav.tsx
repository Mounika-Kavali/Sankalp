import { Drawer, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import SideNavSection from "./SideNavSection";
import usePathname from "@/hooks/usePathName";
import { INavSection } from "@/interfaces/menuInterface";
import sparityLogo from "@/assets/images/organisation-logo/sparityLogo.png";
import {
  sideNavPaperStyles,
  sideNavLogoContainerStyles,
  sideNavLogoLinkStyles,
  sideNavImageStyles,
  sideNavNavigationStyles
} from "../layout.styles";
import paths from "@/paths";

interface SideNavProps {
  sections: INavSection[];
  onTabClick: (_tabId: string) => void;
  activeTab: string | null;
}

function SideNav(props: Readonly<SideNavProps>) {
  const { sections, onTabClick, activeTab } = props;
  const pathName = usePathname();

  return (
    <Drawer
      anchor="left"
      open
      PaperProps={{ sx: sideNavPaperStyles }}
      variant="permanent"
    >
      <Stack sx={{ height: "100%" }}>
        <Stack sx={sideNavLogoContainerStyles}>
          <Link to={paths.dashboard.path} style={sideNavLogoLinkStyles}>
            <img
              src={sparityLogo}
              alt="Company Logo - Go to Dashboard"
              style={sideNavImageStyles}
            />
          </Link>
        </Stack>
        <Stack
          component="nav"
          spacing={5}
          sx={sideNavNavigationStyles}
        >
          {sections.map((section) => (
            <SideNavSection
              items={section.items}
              key={section.id}
              pathname={pathName}
              onTabClick={onTabClick}
              activeTab={activeTab}
            />
          ))}
        </Stack>
      </Stack>
    </Drawer>
  );
}

export default SideNav;
