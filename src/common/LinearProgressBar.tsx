/* eslint-disable react/jsx-props-no-spreading */
import { LinearProgress, LinearProgressProps } from "@mui/material";
import Box from "@mui/material/Box";

interface LinearProgressWithLabelProps extends LinearProgressProps {
  value: number;
}

function LinearProgressWithBar(props: Readonly<LinearProgressWithLabelProps>) {
  return (
    <Box sx={{ width: "100%", marginTop: '1rem' }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ width: "100%", mr: 1 }}>
          <LinearProgress variant="determinate" {...props} />
        </Box>
      </Box>
    </Box>
  );
}

export default LinearProgressWithBar;
