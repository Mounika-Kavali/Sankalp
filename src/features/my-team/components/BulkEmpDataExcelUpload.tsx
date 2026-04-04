/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import PopupDialog from '@/common/modals/PopupDialog';
import ContainedButton from '@/common/buttons/ContainedButton';
import { EmpDataExcelTemplateProps } from '../myTeam.types';
import { useExcelUpload } from '../myTeam.hooks';
import { uploadComponentStyles } from '../myTeam.styles';
import Icon from '@/components/icons/Icon';
import Heading from '@/common/Heading';
import { FILE_UPLOAD_TEXT } from '../myTeam.constants';

function BulkEmpDataExcelUpload({ open, onClose, onFail }: Readonly<EmpDataExcelTemplateProps>) {
  const {
    selectedFile,
    isUploading,
    error,
    isDragActive,
    handleFileChange,
    handleDragEvents,
    handleDrop,
    handleUpload
  } = useExcelUpload({
    onSuccess: onClose,
    onFailure: onFail
  });

  const headerContent = (
    <Box sx={uploadComponentStyles.headerContent}>
      <Box sx={uploadComponentStyles.iconWrapper}>
        <Icon name="upload" fontSize="small" />
      </Box>
      <Box sx={uploadComponentStyles.headingContainer}>
        <Heading variant="main" level="h6">Upload File</Heading>
        <Heading variant="sub" level="h6" sxProp={uploadComponentStyles.subHeading}>
          Select and upload the files of your choice
        </Heading>
      </Box>
    </Box>
  );

  const bodyContent = (
    <Box
      onDragOver={(e) => handleDragEvents(e, true)}
      onDragEnter={(e) => handleDragEvents(e, true)}
      onDragLeave={(e) => handleDragEvents(e, false)}
      onDrop={handleDrop}
      sx={uploadComponentStyles.bodyContent(isDragActive)}
    >
      <Icon name="uploadFile" fontSize="large" />
      <Box sx={uploadComponentStyles.instructionsContainer}>
        <Heading variant="sub" level="h6">{FILE_UPLOAD_TEXT.CHOOSE_OR_DRAG}</Heading>
        <Heading variant="sub" level="h6" sxProp={uploadComponentStyles.instructionsText}>
          {FILE_UPLOAD_TEXT.SUPPORTED_FORMATS}
        </Heading>
      </Box>
      <input type="file" accept=".xls,.xlsx" style={{ display: 'none' }} onChange={handleFileChange} id="file-upload" />
      <Button variant="outlined" sx={uploadComponentStyles.browseButton} component="label" htmlFor="file-upload">
        Browse File
      </Button>
      {selectedFile && (
        <Typography variant="body2" sx={uploadComponentStyles.fileNameText}>
          {selectedFile.name}
        </Typography>
      )}
      {error && (
        <Typography variant="body2" color="error" sx={uploadComponentStyles.errorText}>
          {error}
        </Typography>
      )}
    </Box>
  );

  const footerContent = (
    <ContainedButton onClick={handleUpload} disabled={!selectedFile || isUploading}>
      {isUploading ? 'Uploading...' : 'Upload'}
    </ContainedButton>
  );

  return (
    <PopupDialog
      open={open}
      onClose={onClose}
      header={headerContent}
      body={bodyContent}
      footer={footerContent}
    />
  );
}

export default React.memo(BulkEmpDataExcelUpload);
