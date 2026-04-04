/* eslint-disable react/no-array-index-key */
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Tooltip
} from "@mui/material";
import { useOverallPerformanceRatings } from "../summaryTab.hooks";
import { overallRatingsStyles, sectionTitleStyles } from "../summaryTab.styles";
import { OVERALL_PERFORMANCE_RATING_TITLE, OVERALL_RATINGS_TABLE_HEADERS } from "../summaryTab.constants";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";

function OverallPerformanceRatings() {
  const { transformedData } = useOverallPerformanceRatings();
  const responsiveTitleFontSize = useResponsiveFontSizes('0.6rem');
  const responsiveHeaderFontSize = useResponsiveFontSizes('0.4rem');

  return (
    <Box>
      <Typography variant="h5" sx={{ ...sectionTitleStyles(responsiveTitleFontSize), paddingBottom: 1 }}>
        {OVERALL_PERFORMANCE_RATING_TITLE}
        :
      </Typography>

      <TableContainer component={Paper}>
        <Table stickyHeader aria-label="overall performance ratings table">
          <TableHead>
            <TableRow>
              {OVERALL_RATINGS_TABLE_HEADERS.map((header) => {
                const truncatedLabel = header.label.length > 20
                  ? `${header.label.substring(0, 15)}...`
                  : header.label;

                return (
                  <TableCell
                    key={header.id}
                    sx={{ width: header.width, ...overallRatingsStyles.headerCell }}
                  >
                    <Tooltip title={header.label} arrow>
                      <Typography sx={{
                        fontWeight: 700,
                        fontSize: responsiveHeaderFontSize
                      }}
                      >
                        {truncatedLabel}
                      </Typography>
                    </Tooltip>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody>
            {transformedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={OVERALL_RATINGS_TABLE_HEADERS.length}
                  sx={overallRatingsStyles.noDataCell}
                >
                  No data found
                </TableCell>
              </TableRow>
            ) : (
              transformedData.map((row) => {
                const sharedCount = row.sharedManagers.length || 1;

                return row.sharedManagers.length > 0
                  ? row.sharedManagers.map((shared, idx) => (
                    <TableRow key={`${row.reviewPeriodId}-${idx}`}>
                      {idx === 0 && (
                        [
                          row.quarterName,
                          row.employeeName,
                          row.overallEmpRating ?? '-',
                          row.reportingManager,
                          row.overallReportingManagerRating ?? '-'
                        ].map((val, index) => (
                          <TableCell
                            key={index}
                            rowSpan={sharedCount}
                            sx={overallRatingsStyles.bodyCell}
                          >
                            {val}
                          </TableCell>
                        ))
                      )}
                      <TableCell
                        sx={{
                          ...overallRatingsStyles.bodyCell,
                          borderBottom: idx === sharedCount - 1 ? '1px solid rgba(224, 224, 224, 1)' : 'none'
                        }}
                      >
                        {shared.name}
                      </TableCell>
                      <TableCell
                        sx={{
                          ...overallRatingsStyles.bodyCell,
                          borderBottom: idx === sharedCount - 1 ? '1px solid rgba(224, 224, 224, 1)' : 'none'
                        }}
                      >
                        {shared.rating}
                      </TableCell>
                    </TableRow>
                  ))
                  : (
                    <TableRow key={row.reviewPeriodId}>
                      {[row.quarterName, row.employeeName, row.overallEmpRating ?? '-', row.reportingManager, row.overallReportingManagerRating ?? '-', '-', '-']
                        .map((val, idx) => (
                          <TableCell key={idx} sx={overallRatingsStyles.bodyCell}>
                            {val}
                          </TableCell>
                        ))}
                    </TableRow>
                  );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default OverallPerformanceRatings;
