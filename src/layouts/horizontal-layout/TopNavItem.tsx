import { ButtonBase, Box } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import RouterLink from "@/components/RouterLink";
import { ITopNavItemProps } from "@/interfaces/menuInterface";
import { buttonBaseStyle, iconStyle } from "../layout.styles";

const getLinkProps = (path?: string, external?: boolean) => {
  if (!path) {
    return {};
  }

  if (external) {
    return {
      component: "a",
      href: path,
      target: "_blank",
      rel: "noopener noreferrer"
    };
  }

  return {
    component: RouterLink,
    href: path
  };
};

function TopNavItem(props: Readonly<ITopNavItemProps>) {
  const {
    disabled, icon, title, path, external
  } = props;

  const linkProps = getLinkProps(path, external);

  return (
    <li>
      <ButtonBase
        disabled={disabled}
        sx={buttonBaseStyle}
        {...linkProps}
      >
        {icon && (
        <Tooltip title={title} arrow>
          <Box
            component="span"
            sx={iconStyle}
          >
            {icon}
          </Box>
        </Tooltip>
        )}
      </ButtonBase>
    </li>
  );
}

export default TopNavItem;
