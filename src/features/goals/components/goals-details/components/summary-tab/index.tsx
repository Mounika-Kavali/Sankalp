import {
  Box, Typography, Paper, Grid
} from "@mui/material";
import { useSummaryTabData } from "./summaryTab.hooks";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { sectionTitleStyles, summaryTabStyles } from "./summaryTab.styles";
import { COMMENTS_HISTORY_TITLE, SUMMARY_TAB_SECTIONS } from "./summaryTab.constants";
import EmpPerformanceReviewers from "./components/EmpPerformanceReviewers";
import InternalComments from "./components/InternalComments";
import OverallPerformanceRatings from "./components/OverallPerformanceRatings";

function SummaryTabIndex() {
  useSummaryTabData();

  const titleFontSizes = useResponsiveFontSizes("0.6em");
  const descriptionFontSizes = useResponsiveFontSizes("0.5em");
  const commentsTitleFontSizes = useResponsiveFontSizes("0.6em");

  return (
    <Box sx={summaryTabStyles.wrapperBox}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Box sx={summaryTabStyles.reviewersWrapper}>
            <EmpPerformanceReviewers />
          </Box>
          {SUMMARY_TAB_SECTIONS.map((section) => (
            <Paper key={section.title} sx={summaryTabStyles.sectionPaper}>
              <Typography variant="h5" sx={sectionTitleStyles(titleFontSizes)}>
                {section.title}
              </Typography>
              <Typography variant="body1" sx={summaryTabStyles.sectionDescription(descriptionFontSizes)}>
                {section.description}
              </Typography>
            </Paper>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={summaryTabStyles.commentsWrapper}>
            <Typography variant="h5" sx={summaryTabStyles.commentsTitle(commentsTitleFontSizes)}>
              {COMMENTS_HISTORY_TITLE}
            </Typography>
            <InternalComments />
          </Paper>
        </Grid>
      </Grid>

      <OverallPerformanceRatings />
    </Box>
  );
}

export default SummaryTabIndex;
