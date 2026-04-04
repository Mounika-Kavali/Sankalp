/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import * as React from "react";
import { Box, Button, IconButton } from "@mui/material";
import Icon from "@/components/icons/Icon";
import {
  actionButtonContainerStyles,
  deleteIconStyles
} from "@/styles/common/customTablesStyles";
import { DEFAULT_ICON_NAME } from "@/constants/modules/customTableConstants";
import { IconName } from "@/components/icons/iconsList";

interface ActionCellProps<T extends object> {
  item: T;
  idField: keyof T;
  onNavigate?: (id: string) => void;
  onCellClick?: (id: string, field: string, row: T) => void;
  onActionClick?: (event: React.MouseEvent<HTMLElement>, id: string, row: T) => void;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (event: React.MouseEvent<HTMLElement>, id: string, row: T) => void;
  isNavigateDisabled?: (row: T) => boolean;
  isEditDisabled?: boolean;
  isDeleteDisabled?: boolean;
  iconName?: IconName;
  buttonFontSizes: Record<string, string>;
}

export default function ActionCell<T extends object>({
  item,
  idField,
  onNavigate,
  onCellClick,
  onActionClick,
  onView,
  onEdit,
  onDelete,
  isNavigateDisabled,
  isEditDisabled = false,
  isDeleteDisabled = false,
  iconName,
  buttonFontSizes
}: Readonly<ActionCellProps<T>>) {
  const itemId = item[idField] as string;
  const navigateDisabled = isNavigateDisabled ? isNavigateDisabled(item) : false;
  const handleView = React.useCallback(onView || (() => {}), [onView]);
  if (onNavigate && !onCellClick) {
    return (
      <Button
        variant="contained"
        color="primary"
        size="small"
        onClick={() => onNavigate(itemId)}
        disabled={navigateDisabled}
        sx={{ fontSize: buttonFontSizes }}
      >
        Navigate
      </Button>
    );
  }

  return (
    <Box sx={actionButtonContainerStyles}>
      {onView && (
        <IconButton
          onClick={(event) => (onActionClick ? onActionClick(event, itemId, item) : handleView(itemId))}
          disabled={navigateDisabled}
          aria-label="view action"
        >
          <Icon name={iconName ?? DEFAULT_ICON_NAME} fontSize="small" />
        </IconButton>
      )}
      {onEdit && (
        <IconButton
          onClick={() => onEdit(itemId)}
          disabled={isEditDisabled}
          aria-label="edit"
        >
          <Icon name="editIcon" fontSize="small" />
        </IconButton>
      )}
      {onDelete && (
        <IconButton
          onClick={(event) => onDelete(event, itemId, item)}
          sx={deleteIconStyles}
          aria-label="delete"
          disabled={isDeleteDisabled}
        >
          <Icon name="deleteIcon" fontSize="small" />
        </IconButton>
      )}
    </Box>
  );
}
