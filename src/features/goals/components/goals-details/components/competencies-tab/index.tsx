import { Box, Grid, Typography } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { competenciesIndexStylings } from "./competenciesTab.styles";
import OutlinedButton from "@/common/buttons/OutlinedButton";
import Icon from "@/components/icons/Icon";
import ContainedButton from "@/common/buttons/ContainedButton";
import useResponsiveFontSizes from "@/hooks/useResponsiveFontSizes";
import { useCompetenciesIndex } from "./competenciesTab.hooks";
import { COMP_TEXTS } from "./competenciesTab.constants";
import ComProAccordion from "./components/ComProAccordion";

function CompetenciesTabIndex() {
  const {
    handleSubmit,
    onSave,
    comProList,
    allExpanded,
    toggleAllAccordions,
    handleAccordionChange,
    isDisabled,
    isUpdateMode,
    empSelectedAppraisalData,
    isComQuarterPending,
    formMethods,
    updateCompetencyInForm
  } = useCompetenciesIndex();

  const headerFontSize = useResponsiveFontSizes("1.5em");
  const buttonFontSize = useResponsiveFontSizes("0.6rem");

  return (
    <FormProvider {...formMethods}>
      <Box sx={competenciesIndexStylings.competenciesContainer}>
        <Grid
          container
          sx={competenciesIndexStylings.headerGridContainer}
        >
          <Grid item>
            <Typography
              variant="h5"
              sx={{
                ...competenciesIndexStylings.titleTypography,
                fontSize: headerFontSize
              }}
            >
              {COMP_TEXTS.TITLE}
            </Typography>
          </Grid>
          <Grid item sx={competenciesIndexStylings.buttonsGridItem}>
            <OutlinedButton
              onClick={toggleAllAccordions}
              endIcon={allExpanded ? <Icon name="expandLessIcon" fontSize="small" /> : <Icon name="expandMoreIcon" fontSize="small" />}
              sx={{
                ...competenciesIndexStylings.expandCollapseButton,
                fontSize: buttonFontSize
              }}
            >
              {allExpanded ? "Collapse All" : "Expand All"}
            </OutlinedButton>
            <ContainedButton
              onClick={handleSubmit(onSave)}
              disabled={isDisabled}
              sx={{
                ...competenciesIndexStylings.saveUpdateButton,
                fontSize: buttonFontSize
              }}
            >
              {isUpdateMode ? "Update" : "Save All"}
            </ContainedButton>
          </Grid>
        </Grid>

        <Grid>
          {comProList?.map((comProItem) => {
            const defaultValues = empSelectedAppraisalData?.improvements?.find(
              (improvement) => improvement.competencyId === comProItem.competencyId
            );

            return (
              <ComProAccordion
                key={comProItem.competencyId}
                compId={comProItem.competencyId}
                summary={comProItem.competencyType}
                description={comProItem.comDescription ?? COMP_TEXTS.NO_DESCRIPTION_AVAILABLE}
                isExpanded={comProItem.isExpanded || false}
                onAccordionChange={handleAccordionChange}
                disabled={isDisabled}
                defaultValues={defaultValues}
                currentProLevel={comProItem.currentProLevel || ""}
                currentProId={comProItem.currentProId || ""}
                proficiencyList={comProItem.proficiencies}
                defaultProficiency={comProItem.defaultProficencyId ?? ""}
                isComQuarterPending={isComQuarterPending(comProItem)}
                updateCompetencyInForm={updateCompetencyInForm}
              />
            );
          })}
        </Grid>
      </Box>
    </FormProvider>
  );
}

export default CompetenciesTabIndex;
