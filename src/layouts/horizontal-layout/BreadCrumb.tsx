import React, { startTransition } from "react";
import { Stack, Typography } from "@mui/material";
import {
  BREADCRUMB_PAGES_LABEL,
  BREADCRUMB_SEPARATOR_SYMBOL
} from "../layout.constants";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import useAppNavigation from "@/hooks/useAppNavigation";
import {
  linkActiveStyle, linkStyle, pagesLabelStyle, separatorStyle, stackStyle
} from "../layout.styles";

interface BreadcrumbProps {
  maxItems?: number;
}

function Breadcrumb({ maxItems }: Readonly<BreadcrumbProps>) {
  const { getCurrentBreadcrumbs, navigateTo } = useAppNavigation();
  const pagesLabelResponsiveFontSize = useResponsiveFontSizes('0.5em');
  const linkItemResponsiveFontSize = useResponsiveFontSizes('0.5em');

  const breadcrumbs = getCurrentBreadcrumbs();

  if (breadcrumbs.length <= 1) {
    return null;
  }

  const displayBreadcrumbs = maxItems && breadcrumbs.length > maxItems
    ? [
      breadcrumbs[0],
      { id: -1, label: '...', path: '' },
      ...breadcrumbs.slice(-maxItems + 2)
    ]
    : breadcrumbs;

  const handleBreadcrumbClick = (path: string) => {
    startTransition(() => {
      navigateTo(path);
    });
  };

  return (
    <Stack direction="row" spacing={1} alignItems="center" sx={stackStyle}>
      <Typography variant="body1" sx={pagesLabelStyle(pagesLabelResponsiveFontSize as string)}>
        {BREADCRUMB_PAGES_LABEL}
      </Typography>

      <Typography sx={separatorStyle(pagesLabelResponsiveFontSize as string)}>
        {BREADCRUMB_SEPARATOR_SYMBOL}
      </Typography>

      {displayBreadcrumbs.map((crumb, index) => {
        const isLast = index === displayBreadcrumbs.length - 1;
        const isEllipsis = crumb.label === '...';

        const renderCrumb = () => {
          if (isLast || isEllipsis) {
            return (
              <Typography variant="body1" sx={linkActiveStyle(linkItemResponsiveFontSize as string)}>
                {crumb.label}
              </Typography>
            );
          }

          return (
            <>
              <Typography
                variant="body1"
                sx={linkStyle(linkItemResponsiveFontSize as string)}
                onClick={() => handleBreadcrumbClick(crumb.path)}
              >
                {crumb.label}
              </Typography>
              <Typography sx={separatorStyle(pagesLabelResponsiveFontSize as string)}>
                {BREADCRUMB_SEPARATOR_SYMBOL}
              </Typography>
            </>
          );
        };

        return <React.Fragment key={crumb.id}>{renderCrumb()}</React.Fragment>;
      })}

    </Stack>
  );
}

export default Breadcrumb;
