// src/components/TopNav.tsx

import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import { IconButton, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserProfile from "@/components/UserProfile";
import Icon from "@/components/icons/Icon";
import { INavSection } from "@/interfaces/menuInterface";
import Breadcrumb from "./BreadCrumb";
import useResponsiveDimensions from "@/hooks/useResponsiveDimensions";
import paths from "@/paths";

import {
  drawerPaperSx,
  breadcrumbStackSx,
  iconStackSx
} from "../layout.styles";

interface TopNavProps {
  sections: INavSection[];
}

function TopNav(_props: Readonly<TopNavProps>) {
  const { height: responsiveHeight } = useResponsiveDimensions({ xlHeight: "7vh" });
  const topNavHeight: string = (responsiveHeight || "7vh") as string;
  const navigate = useNavigate();

  return (
    <Drawer
      anchor="top"
      open
      PaperProps={{
        sx: drawerPaperSx(topNavHeight)
      }}
      variant="permanent"
    >
      <Stack
        sx={breadcrumbStackSx}
      >
        <Breadcrumb />
      </Stack>
      <Stack
        sx={iconStackSx}
      >
        <Tooltip title="Guide">
          <IconButton
            onClick={() => navigate(paths.guide.path)}
            sx={{ mr: 1 }}
          >
            <Icon name="questionMarkIcon" fontSize="medium" />
          </IconButton>
        </Tooltip>
        <UserProfile />
      </Stack>
    </Drawer>
  );
}

export default TopNav;
