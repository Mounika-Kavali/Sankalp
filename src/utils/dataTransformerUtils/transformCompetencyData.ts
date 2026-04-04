import { ComProMapType, ProficiencyData } from "@/interfaces/pms";
import { CompetencyProficiencyMap } from "@/slices/userDetails";
import { ExtendedComProMapType } from "@/features/goals/components/goals-details/components/competencies-tab/competenciesTab.types";

const processCompetencyData = (
  competencyDetails: CompetencyProficiencyMap[] | undefined,
  comProDetails: ComProMapType[]
): ExtendedComProMapType[] => {
  if (!competencyDetails || !comProDetails) return [];

  const competencyMap = new Map(
    competencyDetails.map((mapping) => [mapping.comProMapId, mapping])
  );

  return comProDetails.map((comProMap) => {
    const competencyCopy: ExtendedComProMapType = {
      ...comProMap,
      proficiencies: comProMap.proficiencies.map((prof) => ({ ...prof })),
      isExpanded: true
    };

    competencyCopy.proficiencies.forEach((proficiency: ProficiencyData) => {
      if (competencyMap.has(proficiency.comProBehMapId)) {
        competencyCopy.currentProficiency = proficiency.proficiencyType;
        competencyCopy.currentComProMapid = proficiency.comProBehMapId;
        competencyCopy.currentProLevel = proficiency.proficiencyLevel;
        competencyCopy.currentProId = proficiency.proficiencyId;
      }
    });
    return competencyCopy;
  });
};

export default processCompetencyData;
