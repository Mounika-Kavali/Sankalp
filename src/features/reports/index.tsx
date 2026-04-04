/* eslint-disable no-param-reassign */
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionSummary,
  Box,
  Grid,
  Typography
} from "@mui/material";
import { useSelector } from "react-redux";
import ArrowForwardIcon from '@mui/icons-material/ChevronRight';
import { useNavigate } from "react-router-dom";
import { menuItems } from "../../constants/APIs";
import { fetchItems } from "../../controllers/ApiController";
import { RootState } from "../../store";
import Heading from "../../common/Heading";
import Loader from "@/common/loaders/UiLoader/UiLoader";

export interface MenuItem {
    menuId: string;
    menuName: string;
    menuPath: string;
  }

function ReportsDashboard() {
  const navigate = useNavigate();
  const userDetails = useSelector((state: RootState) => state.userDetails.data);
  console.log("ReportsDashboard component rendered",userDetails);
  const [reportList, setReportList] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMenuItems = async () => {
      if (userDetails && userDetails.roleId) {
        setLoading(true);
        const { roleId } = userDetails;
        const reportsList = await fetchItems(`${menuItems}?parentName=Report&roleId=${roleId}`);
        setLoading(false);
        setReportList(reportsList);
      }
    };

    fetchMenuItems();
  }, [userDetails?.roleId]);

  const handleOnItemClick = (item: MenuItem) => {
    navigate(`/reports${item.menuPath}`);
  };

  return (
    <>
      {loading && <Loader />}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Heading level="h5" variant="main" align="left" sxProp={{ fontSize: '25px', fontWeight: '600', color: '#092455' }}>
          Reports
        </Heading>
        <Grid>
          {reportList.map((item: MenuItem) => (
            <Accordion
              key={item.menuId}
              expanded={false}
              onChange={() => handleOnItemClick(item)}
              sx={{
                border: `1px solid #E0EAF5`,
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                "&:before": { display: "none" },
                "&:hover": { boxShadow: "0 3px 10px rgba(0, 0, 0, 0.08)" },
                mb: 2,
                transition: "all 0.25s ease-in-out",
                overflow: "hidden",
                backgroundColor: 'inherit' // Highlight background
              }}
            >
              <AccordionSummary
                expandIcon={<ArrowForwardIcon sx={{ color: '#6E8BB7', fontSize: "1.2rem" }} />}
                id={`panel-${item.menuId}`}
                sx={{
                  bgcolor: "#F8FAFF",
                  borderBottom: "none",
                  transition: "all 0.3s ease",
                  py: 1.5,
                  '&:hover': {
                    bgcolor: "#EDF6FF"
                  },
                  '&:active': {
                    bgcolor: "#D4E9FF"
                  },
                  '&:focus': {
                    outline: 'none'
                  },
                  '&.Mui-focusVisible': {
                    bgcolor: "#EDF6FF",
                    boxShadow: 'inset 0 0 0 1px #A3C2E3'
                  },
                  '& .MuiAccordionSummary-content': {
                    margin: "4px 0"
                  }
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    justifyContent: 'space-between'
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      flexShrink: 0,
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: "#2C3E50",
                      opacity: 1,
                      letterSpacing: "0.2px",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {item.menuName}
                  </Typography>

                </Box>
              </AccordionSummary>
            </Accordion>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default ReportsDashboard;
