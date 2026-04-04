import { SxProps, Theme } from '@mui/material';

export const profileIndexStyles = {
  mainContainer: {
    p: 1
  },
  paperSection: {
    pl: 2,
    mb: 3
  } as SxProps<Theme>,
  loadingDisplay: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
    fontSize: '1.5rem',
    color: 'text.secondary'
  } as SxProps<Theme>
};

export const basicProfileStyles = {
  mainContainer: (responsiveHeight: object) => ({
    display: 'flex',
    alignItems: 'center',
    ...responsiveHeight
  }) as SxProps<Theme>,
  imageContainer: (responsiveDimensions: object) => ({
    ...responsiveDimensions,
    bgcolor: '#1D3A6E',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderRadius: '1px',
    overflow: 'hidden'
  }) as SxProps<Theme>,
  profileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  } as SxProps<Theme>,
  initialsTypography: (responsiveFontSize: object) => ({
    ...responsiveFontSize,
    fontWeight: 400,
    lineHeight: '20px'
  }) as SxProps<Theme>,
  uploadIconButton: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    boxShadow: 2,
    p: 0.5
  } as SxProps<Theme>,
  detailsStack: {
    ml: 2,
    flexGrow: 1
  } as SxProps<Theme>,
  nameTypography: {
    lineHeight: 1.2
  } as SxProps<Theme>,
  divider: {
    my: 1
  } as SxProps<Theme>,
  infoLabel: (responsiveFontSize: object) => ({
    ...responsiveFontSize,
    fontWeight: '600'
  }) as SxProps<Theme>,
  infoValue: {
    color: '#3b3b3b'
  } as SxProps<Theme>
};

export const detailsComponentStyles = {
  paperContainer: {
    pt: 2,
    pb: 2,
    width: '100%'
  } as SxProps<Theme>,
  headerBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    lineHeight: 5,
    ml: 1
  },
  headerTypography: {
    fontSize: '1rem'
  } as SxProps<Theme>,
  divider: {
    mb: 1
  } as SxProps<Theme>,
  formFieldsContainer: {
    px: 2,
    py: 1,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 1
  },
  fieldBox: {
    width: 'calc(50% - 8px)'
  },
  fullWidthFieldBox: {
    width: '100%'
  },
  labelTypography: {
    fontSize: 13,
    fontWeight: 600,
    mb: 0.75,
    color: '#000'
  } as SxProps<Theme>,
  valueTypography: {
    fontSize: 14,
    color: '#3b3b3b'
  } as SxProps<Theme>
};
