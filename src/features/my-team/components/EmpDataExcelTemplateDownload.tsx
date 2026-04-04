import { Box } from '@mui/material';
import ContainedButton from '@/common/buttons/ContainedButton';
import { useExcelDownload } from '../myTeam.hooks';
import { EmpDataExcelTemplateProps } from '../myTeam.types';
import PopupDialog from '@/common/modals/PopupDialog';
import { downloadComponentStyles } from '../myTeam.styles';
import Heading from '@/common/Heading';
import excelSheetImage from '@/assets/images/excelSheetImage.png';
import { EXCEL_TEMPLATE_INFO_TEXT } from '../myTeam.constants';

function EmpDataExcelTemplateDownload({ open, onClose, onFail }
  : Readonly<EmpDataExcelTemplateProps>) {
  const { isDownloading, handleDownload } = useExcelDownload({
    onSuccess: onClose,
    onFailure: onFail
  });

  const footerContent = (
    <ContainedButton onClick={handleDownload} disabled={isDownloading}>
      {isDownloading ? 'Downloading...' : 'Download'}
    </ContainedButton>
  );

  return (
    <PopupDialog
      open={open}
      onClose={onClose}
      header=""
      body={(
        <Box sx={downloadComponentStyles.bodyContent}>
          <img src={excelSheetImage} alt="Excel-Img" style={downloadComponentStyles.image} />
          <Heading variant="sub" level="h6" sxProp={downloadComponentStyles.subHeading}>
            {EXCEL_TEMPLATE_INFO_TEXT}
          </Heading>
        </Box>
      )}
      footer={footerContent}
    />
  );
}

export default EmpDataExcelTemplateDownload;
