import {
  Accordion, AccordionSummary, AccordionDetails, Box, Typography, Tooltip
} from '@mui/material';
import { AccordionQuarterStylings } from '../goalsDetails.styles';
import { ACCORDION_CONSTANTS } from '../goalsDetails.constants';
import Icon from '@/components/icons/Icon';
import { AccordionQuarterProps } from '../goalsDetails.types';

export default function AccordionQuarter({
  quarter,
  isExpanded,
  onToggle,
  isAccessible,
  isCurrentEditableQuarter,
  isApproved,
  isQuarterPending,
  renderForm
}: Readonly<AccordionQuarterProps>) {
  return (
    <Accordion
      expanded={isExpanded}
      onChange={onToggle}
      disabled={!isAccessible}
      sx={AccordionQuarterStylings.getAccordionSx(isExpanded, isAccessible)}
    >
      <AccordionSummary
        expandIcon={<Icon name="expandMoreIcon" fontSize="small" />}
        sx={AccordionQuarterStylings.getSummarySx(isExpanded)}
      >
        <Box sx={AccordionQuarterStylings.summaryContainerSx}>
          <Typography sx={AccordionQuarterStylings.summaryTitleSx}>
            {`${quarter.periodName} (${quarter.startDate} - ${quarter.endDate})`}
          </Typography>
          {isCurrentEditableQuarter
          && (
          <Box sx={AccordionQuarterStylings.currentBadgeSx}>
            {ACCORDION_CONSTANTS.CURRENT_QUARTER_BADGE}
          </Box>
          )}
          {isApproved && (
          <Box sx={AccordionQuarterStylings.approvedBadgeSx}>
            {ACCORDION_CONSTANTS.APPROVED_QUARTER_BADGE}
          </Box>
          )}

          {isQuarterPending && !isApproved && (
          <Tooltip title={ACCORDION_CONSTANTS.PENDING_QUARTER_TOOLTIP} arrow>
            <Box sx={AccordionQuarterStylings.pendingBadgeSx}>
              <Box sx={AccordionQuarterStylings.pendingDotSx} />
              <Typography variant="caption" sx={AccordionQuarterStylings.pendingTextSx}>
                {ACCORDION_CONSTANTS.PENDING_QUARTER_STATUS}
              </Typography>
            </Box>
          </Tooltip>
          )}
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={AccordionQuarterStylings.detailsSx}>
        {renderForm()}
      </AccordionDetails>
    </Accordion>
  );
}
