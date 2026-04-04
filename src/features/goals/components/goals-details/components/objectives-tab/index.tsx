import {
  Box, Grid, Typography, useTheme
} from "@mui/material";
import { useObjectivesIndex } from "./objectivesTab.hooks";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import ContainedButton from "@/common/buttons/ContainedButton";
import ObjectiveForm from "./components/ObjectiveForm";
import ObjAccordion from "./components/ObjAccordion";
import ConfirmationModal from "@/common/modals/ConfirmationModal";
import { ObjectivesIndexStyles } from "./objectivesTab.styles";
import Icon from "@/components/icons/Icon";
import { OBJ_TEXTS, TOAST_MESSAGES } from "./objectivesTab.constants";
import { SUCCESS_MESSAGES } from "@/constants/messages";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";

export default function ObjectivesTabIndex() {
  const theme = useTheme();
  const {
    addWindow,
    fetchedObjectives,
    appraisalId,
    disableObjectiveActions,
    disableObjectiveEditing,
    allExpanded,
    toggleAllAccordions,
    handleAddObjective,
    handleSuccess,
    handleFail,
    handleDeleteClick,
    confirmDeleteModal,
    closeConfirmModal,
    handleDeleteConfirm,
    isObjQuarterPending,
    handleAccordionToggle,
    expandedAccordionIds
  } = useObjectivesIndex();

  const headerFontSize = useResponsiveFontSizes("1.5em");
  const buttonFontSize = useResponsiveFontSizes("0.6rem");
  const descriptionFontSize = useResponsiveFontSizes("0.7rem");

  return (
    <Box sx={ObjectivesIndexStyles.mainContainerSx}>
      <Grid container sx={ObjectivesIndexStyles.headerGridSx}>
        <Grid item xs={4} />
        <Grid item xs={4} sx={ObjectivesIndexStyles.titleGridSx}>
          <Typography variant="h5" sx={{ ...ObjectivesIndexStyles.titleTypographySx, fontSize: headerFontSize }}>
            {OBJ_TEXTS.TITLE}
          </Typography>
        </Grid>
        <Grid item xs={4} sx={ObjectivesIndexStyles.actionsGridSx(addWindow)}>
          {!addWindow && fetchedObjectives?.length > 0 && (
            <OutlinedButton
              onClick={toggleAllAccordions}
              endIcon={allExpanded ? <Icon name="expandLessIcon" fontSize="small" /> : <Icon name="expandMoreIcon" fontSize="small" />}
              sx={{
                ...ObjectivesIndexStyles.toggleButtonSx,
                fontSize: buttonFontSize
              }}
            >
              {allExpanded ? "Collapse All" : "Expand All"}
            </OutlinedButton>
          )}
          <ContainedButton
            sx={{
              ...ObjectivesIndexStyles.addButtonSx(theme),
              fontSize: buttonFontSize
            }}
            onClick={handleAddObjective}
            disabled={disableObjectiveActions}
          >
            Add New
          </ContainedButton>
        </Grid>
      </Grid>

      {!addWindow && (
        <Typography sx={{
          ...ObjectivesIndexStyles.descriptionTextSx,
          fontSize: descriptionFontSize
        }}
        >
          {OBJ_TEXTS.DESCRIPTION_TEXT}
        </Typography>
      )}

      <Box sx={ObjectivesIndexStyles.contentContainerSx}>
        {addWindow ? (
          <ObjectiveForm
            operation="add"
            onClose={handleAddObjective}
            onSuccess={handleSuccess(SUCCESS_MESSAGES.CREATE('Goal'))}
            onFail={handleFail}
            appraisalId={appraisalId ?? ""}
          />
        ) : (
          <Box display="flex" flexDirection="column" alignItems="flex-start" width="100%">
            <Grid container spacing={2} sx={{ width: "100%" }}>
              {fetchedObjectives?.length > 0 ? (
                fetchedObjectives.map((item, index) => (
                  <Grid
                    item
                    xs={12}
                    key={item.empAppObjMappingId}
                    sx={ObjectivesIndexStyles.accordionItemSx(index)}
                  >
                    <ObjAccordion
                      key={item.empAppObjMappingId}
                      objective={item}
                      expanded={expandedAccordionIds.includes(item.empAppObjMappingId ?? '')}
                      onToggle={() => handleAccordionToggle(item.empAppObjMappingId, !expandedAccordionIds.includes(item.empAppObjMappingId ?? ''))}
                      appraisalId={appraisalId ?? ''}
                      onDelete={() => handleDeleteClick(item.empAppObjMappingId ?? '')}
                      onUpdate={handleSuccess(SUCCESS_MESSAGES.UPDATE('Goal Performance'))}
                      isEditingDisabled={disableObjectiveEditing}
                      isObjQuarterPending={isObjQuarterPending(item)}
                    />
                  </Grid>
                ))
              ) : (
                <Box sx={ObjectivesIndexStyles.noGoalsContainerSx}>
                  <Typography>{OBJ_TEXTS.NO_GOALS_TEXT}</Typography>
                </Box>
              )}
            </Grid>
          </Box>
        )}
      </Box>

      {confirmDeleteModal && (
        <ConfirmationModal
          message={TOAST_MESSAGES.confirmDelete}
          show={confirmDeleteModal}
          close={closeConfirmModal}
          btn1Title="Cancel"
          btn2Title="Delete"
          btn1Color="secondary"
          btn2Color="error"
          onClickBtn1={closeConfirmModal}
          onClickBtn2={handleDeleteConfirm}
        />
      )}
    </Box>
  );
}
