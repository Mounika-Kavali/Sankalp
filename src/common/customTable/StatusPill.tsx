import { Box, Typography } from "@mui/material";

interface StatusPillProps {
  status: string;
}

const getStatusStyles = (status: string) => {
  const lowerStatus = status.toLowerCase();
  switch (lowerStatus) {
    case "over due":
      return {
        backgroundColor: "#FEF3F2",
        color: "#B42318"
      };
    case "completed":
    case "paid":
      return {
        backgroundColor: "#ECFDF3",
        color: "#027A48"
      };
    case "pending":
      return {
        backgroundColor: "#FFFAEB",
        color: "#B54708"
      };
    default:
      return {
        backgroundColor: "#F2F4F7",
        color: "#344054"
      };
  }
};

export default function StatusPill({ status }: Readonly<StatusPillProps>) {
  const styles = getStatusStyles(status);

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        borderRadius: "16px",
        ...styles
      }}
    >
      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: 500,
          lineHeight: "18px"
        }}
      >
        {status}
      </Typography>
    </Box>
  );
}
