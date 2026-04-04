import {
  CompetencyCategoryType, ComProMapType, EmpProficiencyData, ICompetencyData,
  ProficiencyData
} from "@/interfaces/pms";

export interface CompetencyDetailsModalProps {
  open: boolean;
  onClose: () => void;
  competencyId: string;
  competencyName: string;
}

export interface CompetencyCategory {
  competencyCategoryId: number;
  categoryName: string;
  categoryDescription: string;
}

export interface CategoriesListProps {
  categories: CompetencyCategoryType[];
}

export interface ComProDetails {
    competencyId: string;
    currentProId: string;
    currentComProMapid: string;
    competencyType: string;
    comDescription: string;
    isExpanded: boolean;
    currentProLevel: string;
    proficiencies: string[];
    defaultProficencyId: string;
}

export interface ComProFormValues {
  competencies: EmpProficiencyData[];
}

export interface ExtendedComProMapType extends ComProMapType {
  isExpanded?: boolean;
}

export interface ControlledAccordionsType {
  compId: string;
  summary: string;
  defaultValues: ICompetencyData | undefined;
  description: string;
  proficiencyList: ProficiencyData[];
  defaultProficiency: string;
  currentProLevel: string;
  currentProId: string;
  isExpanded: boolean;
  disabled?: boolean;
  onAccordionChange?: (_id: string, _expanded: boolean) => void;
  isComQuarterPending: boolean;
  fieldIndex?: number;
  updateCompetencyInForm?: (_competencyId: string,
    _proficiencyId: string, _comProBehMapId: string,
    _empComProImprovementId?: string) => void;
}
