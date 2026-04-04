import { Box, Typography, Tooltip } from "@mui/material";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import HeaderItemStyles from "../styles/componentStyles/headerInfoItem";

export default function HeaderInfoItem({ label, value }: Readonly<{
  label: string;
  value: string;
}>) {
  const labelFontSizes = useResponsiveFontSizes('0.4em');
  const valueFontSizes = useResponsiveFontSizes('0.6em');

  return (
    <Box sx={HeaderItemStyles.infoItem}>
      <Tooltip title={label} placement="left" arrow>
        <Typography sx={{ ...HeaderItemStyles.infoLabel, fontSize: labelFontSizes }} noWrap>
          {label}
        </Typography>
      </Tooltip>

      <Tooltip title={value || '-'} placement="right" arrow>
        <Typography
          sx={{
            ...HeaderItemStyles.infoValue,
            fontSize: valueFontSizes
          }}
          noWrap
        >
          {value || '-'}
        </Typography>
      </Tooltip>
    </Box>
  );
}
