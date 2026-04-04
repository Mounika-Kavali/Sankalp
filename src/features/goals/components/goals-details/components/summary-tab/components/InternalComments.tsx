import { useTheme } from "@mui/material/styles";
import { Avatar, Paper, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { Box } from "@mui/system";
import { formatShortDateTime } from "@/utils/commonUtils";
import { RootState } from "@/store";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import Loader from "@/common/loaders/UiLoader/UiLoader";

import { internalCommentsStyles } from "../summaryTab.styles";
import { NO_COMMENTS_TEXT } from "../summaryTab.constants";

function InternalComments() {
  const theme = useTheme();
  const { appraisalComments, loading } = useSelector((state: RootState) => state.appraisal);

  const noCommentsTextSize = useResponsiveFontSizes('0.1rem');
  const commentedByNameSize = useResponsiveFontSizes('0.4rem');
  const commentedDateSize = useResponsiveFontSizes('0.3rem');
  const commentBodySize = useResponsiveFontSizes('0.5rem');
  const avatarFontSize = useResponsiveFontSizes('0.5rem');

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <Loader />
      </Box>
    );
  }

  return (
    <Paper elevation={0} sx={internalCommentsStyles.wrapperPaper(theme)}>
      <Box sx={internalCommentsStyles.scrollBox(theme)}>
        {appraisalComments.length === 0 ? (
          <Box sx={internalCommentsStyles.noCommentsWrapper(theme)}>
            <Box sx={internalCommentsStyles.noCommentsIcon}>
              <Typography sx={{ color: '#3B6CE3', fontWeight: 'bold' }}>!</Typography>
            </Box>
            <Typography
              variant="body2"
              sx={internalCommentsStyles.noCommentsTextWrapper(theme, noCommentsTextSize)}
            >
              {NO_COMMENTS_TEXT}
            </Typography>
          </Box>
        ) : (
          appraisalComments.map((comment, index) => (
            <Paper
              key={comment.commentId || index}
              elevation={0}
              sx={internalCommentsStyles.commentCard(theme)}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
                <Avatar sx={{ ...internalCommentsStyles.avatar, fontSize: avatarFontSize }}>
                  {comment.commentedByName?.charAt(0) ?? 'U'}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Box sx={internalCommentsStyles.commentHeader}>
                    <Typography
                      variant="subtitle2"
                      sx={internalCommentsStyles.commentedByName(theme, commentedByNameSize)}
                    >
                      {comment.commentedByName ?? 'User'}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={internalCommentsStyles.commentedDate(theme, commentedDateSize)}
                    >
                      {formatShortDateTime(comment.createdDate)}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={internalCommentsStyles.commentBody(theme, commentBodySize)}
                  >
                    {comment.comment}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          ))
        )}
      </Box>
    </Paper>
  );
}

export default InternalComments;
