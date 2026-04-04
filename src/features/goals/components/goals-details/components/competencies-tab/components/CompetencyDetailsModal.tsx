import { Box, CircularProgress, Typography } from "@mui/material";
import { competencyModalStylings as styles } from "../competenciesTab.styles";
import { COMPETENCY_MODAL_TEXTS } from "../competenciesTab.constants";
import { CategoriesListProps, CompetencyDetailsModalProps } from "../competenciesTab.types";
import { useCompetencyDetails } from "../competenciesTab.hooks";
import PopupStructure from "@/common/modals/PopupStructure";

const formatDescriptionHtml = (html: string) => ({
  __html: html
    .replace(/- /g, "• ")
    .replace(/•/g, '<span style="color:#3182CE;font-weight:500;margin-right:4px">•</span>')
});

function LoadingState() {
  return (
    <Box sx={styles.loadingContainer}>
      <CircularProgress size={48} sx={styles.styledCircularProgress} />
      <Typography variant="body1" sx={styles.loadingText}>
        {COMPETENCY_MODAL_TEXTS.LOADING_TEXT}
      </Typography>
    </Box>
  );
}

function EmptyState() {
  return (
    <Box sx={styles.emptyStateContainer}>
      <Box sx={styles.emptyStateIcon}>
        <CircularProgress size={30} sx={{ color: "#A3C2E3", opacity: 0.7 }} />
      </Box>
      <Typography variant="h6" sx={styles.emptyStateTitle}>
        {COMPETENCY_MODAL_TEXTS.EMPTY_TITLE}
      </Typography>
      <Typography variant="body2" sx={styles.emptyStateText}>
        {COMPETENCY_MODAL_TEXTS.EMPTY_DESCRIPTION}
      </Typography>
    </Box>
  );
}

function CategoriesList({ categories }: Readonly<CategoriesListProps>) {
  return (
    <Box sx={styles.categoriesContainer}>
      {categories.map((category, index: number) => (
        <Box
          key={category.competencyCategoryId}
          sx={styles.categoryItem(index % 2 === 0, index * 0.1)}
        >
          <Typography variant="h6" sx={styles.categoryTitle}>
            {category.categoryName}
          </Typography>
          <Typography
            variant="body1"
            sx={styles.categoryDescription}
            dangerouslySetInnerHTML={formatDescriptionHtml(category.categoryDescription)}
          />
        </Box>
      ))}
    </Box>
  );
}

export default function CompetencyDetailsModal({
  open,
  onClose,
  competencyId,
  competencyName
}: Readonly<CompetencyDetailsModalProps>) {
  const { competencyCategories, categoriesLoading } = useCompetencyDetails(open, competencyId);

  const renderContent = () => {
    if (categoriesLoading) return <LoadingState />;
    if (competencyCategories?.length > 0) {
      return <CategoriesList categories={competencyCategories} />;
    }
    return <EmptyState />;
  };

  return (
    <PopupStructure open={open} onClose={onClose} title={competencyName} maxWidth="md" fullWidth>
      <Typography variant="h6" sx={styles.sectionHeader}>
        {COMPETENCY_MODAL_TEXTS.SECTION_HEADER}
      </Typography>
      {renderContent()}
    </PopupStructure>
  );
}
