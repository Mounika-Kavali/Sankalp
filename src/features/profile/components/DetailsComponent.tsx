/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import {
  Grid, Paper, Typography, Divider, Box
} from '@mui/material';
import React from 'react';
import { detailsComponentStyles } from '../profile.styles';
import { DetailsComponentProps } from '../profile.types';
import { isAddressField, isContactField, isRegularField } from '../profile.constants';

const renderDisplayField = (
  fieldKey: string,
  fieldValue: string,
  fullWidth = false
) => (
  <Box
    key={fieldKey}
    sx={fullWidth ? detailsComponentStyles.fullWidthFieldBox : detailsComponentStyles.fieldBox}
  >
    <Box sx={{ mt: 1 }}>
      <Typography
        sx={detailsComponentStyles.labelTypography}
        gutterBottom
      >
        {fieldKey}
      </Typography>
      <Typography
        sx={detailsComponentStyles.valueTypography}
      >
        {fieldValue || '-'}
        {' '}
      </Typography>
    </Box>
  </Box>
);

function DetailsComponent(props: Readonly<DetailsComponentProps>) {
  const { detailsHeader, detailsObject } = props;

  return (
    <Grid container item xs={12} md={6}>
      <Paper elevation={2} sx={detailsComponentStyles.paperContainer}>
        <Box sx={detailsComponentStyles.headerBox}>
          <Typography sx={detailsComponentStyles.headerTypography}>
            {detailsHeader}
          </Typography>
          {/* No edit/save buttons needed */}
        </Box>
        <Divider sx={detailsComponentStyles.divider} />
        <Box sx={detailsComponentStyles.formFieldsContainer}>
          {Object.keys(detailsObject)
            .filter(isContactField)
            .map((key) => renderDisplayField(key, detailsObject[key]))}

          {Object.keys(detailsObject)
            .filter(isRegularField)
            .map((key) => renderDisplayField(key, detailsObject[key]))}

          {Object.keys(detailsObject)
            .filter(isAddressField)
            .map((key) => renderDisplayField(key, detailsObject[key], true))}
        </Box>
      </Paper>
    </Grid>
  );
}

export default React.memo(DetailsComponent);
