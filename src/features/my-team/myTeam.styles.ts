import { SxProps, Theme } from "@mui/material";
import React from "react";

export const pageContainer: SxProps<Theme> = {
  width: '85vw',
  display: 'flex',
  flexDirection: 'column'
  // padding: '4% 2%'
  // backgroundColor: '#F7F8FC'
};

export const headerContainer: SxProps<Theme> = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

export const headingStyle: SxProps<Theme> = {
  fontSize: '25px',
  fontWeight: '600',
  color: '#092455'
};

export const buttonGroupStyle: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  gap: "8px"
};

export const downloadComponentStyles = {
  bodyContent: {
    textAlign: 'center'
  } as SxProps<Theme>,
  image: {
    width: '100px',
    marginBottom: '6px'
  } as React.CSSProperties,
  subHeading: {
    fontSize: '14px'
  } as SxProps<Theme>
};

export const uploadComponentStyles = {
  headerContent: {
    display: 'flex',
    alignItems: 'center'
  } as SxProps<Theme>,
  iconWrapper: {
    border: '2px solid',
    borderColor: 'primary.main',
    borderRadius: '50%',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2
  } as SxProps<Theme>,
  headingContainer: {
    display: 'flex',
    flexDirection: 'column'
  } as SxProps<Theme>,
  subHeading: {
    fontSize: '12px'
  } as SxProps<Theme>,
  bodyContent: (isDragActive: boolean) => ({
    border: '2px dashed',
    borderColor: isDragActive ? 'primary.main' : 'grey.400',
    padding: 4,
    textAlign: 'center',
    borderRadius: 2,
    marginTop: 2,
    backgroundColor: isDragActive ? 'rgba(0, 0, 255, 0.1)' : 'transparent'
  }) as SxProps<Theme>,
  instructionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  } as SxProps<Theme>,
  instructionsText: {
    fontSize: '12px'
  } as SxProps<Theme>,
  browseButton: {
    marginTop: 2
  } as SxProps<Theme>,
  fileNameText: {
    marginTop: 2
  } as SxProps<Theme>,
  errorText: {
    marginTop: 2
  } as SxProps<Theme>
};
