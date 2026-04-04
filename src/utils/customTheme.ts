/* eslint-disable no-shadow */
import {
  createTheme, alpha, PaletteOptions, SimplePaletteColorOptions
} from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    tertiary: SimplePaletteColorOptions;
  }
  interface PaletteOptions {
    tertiary?: SimplePaletteColorOptions;
  }
}

const getDesignTokens = (mode: 'light' | 'dark') => {
  const lightPalette: PaletteOptions = {
    primary: {
      main: '#092455', light: '#3B6CE3', dark: '#204CBD', contrastText: '#ffffff'
    },
    secondary: {
      main: '#667085', light: '#9e9e9e', dark: '#464362', contrastText: '#ffffff'
    },
    tertiary: {
      main: '#aa7ae7', light: '#d3b1ff', dark: '#8338e3', contrastText: '#ffffff'
    },
    background: { default: '#F7F8FC', paper: '#ffffff' },
    text: { primary: '#2C3E50', secondary: '#667085', disabled: '#B5B7C0' },
    error: { main: '#F44336', light: '#ff2323', dark: '#B42318' },
    warning: { main: '#FBC02D', light: '#f69719', dark: '#F79620' },
    success: { main: '#4CAF50', light: '#66bb6a', dark: '#45a049' },
    info: { main: '#E8F4FF', light: '#EDF6FF', dark: '#C4DFFF' },
    divider: '#EAECF0'
  };

  const darkPalette: PaletteOptions = {
    primary: {
      main: '#3B6CE3', light: '#66C9EE', dark: '#092455', contrastText: '#ffffff'
    },
    secondary: {
      main: '#B5B7C0', light: '#dcdada', dark: '#9e9e9e', contrastText: '#1c1c1c'
    },
    tertiary: {
      main: '#aa7ae7', light: '#d3b1ff', dark: '#8338e3', contrastText: '#ffffff'
    },
    background: { default: '#121212', paper: '#1e1e1e' },
    text: { primary: '#ffffff', secondary: '#B5B7C0', disabled: '#6b7280' },
    error: { main: '#ff2323', light: '#ff4d4d', dark: '#B42318' },
    warning: { main: '#FBC02D', light: '#f69719', dark: '#F79620' },
    success: { main: '#4caf50', light: '#66bb6a', dark: '#388e3c' },
    info: { main: '#2C5282', light: '#D4E9FF', dark: '#1E4C9E' },
    divider: 'rgba(255, 255, 255, 0.12)'
  };

  const selectedPalette = mode === 'light' ? lightPalette : darkPalette;

  const baseTheme = createTheme({
    palette: {
      mode,
      ...selectedPalette
    },
    shadows: [
      'none',
      '0px 1px 2px 0px rgba(16, 24, 40, 0.06), 0px 1px 3px 0px rgba(16, 24, 40, 0.1)',
      '0px 2px 8px rgba(0, 0, 0, 0.1)',
      'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
      '0px 3.5px 5.5px 0px rgba(0, 0,0, 0.1)',
      '0 4px 8px rgba(0, 0, 0, 0.1)',
      '0 6px 12px rgba(0, 0, 0, 0.15)',
      'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none',
      'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none',
      'none', 'none'
    ]
  });

  return createTheme(baseTheme, {
    typography: {
      fontFamily: ['Poppins', 'Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
      h1: { fontWeight: 700, fontSize: '3.2em', lineHeight: 1.1 },
      h4: { fontWeight: 700, fontSize: '2rem' },
      h5: { fontWeight: 600, fontSize: '1.5rem' },
      h6: { fontWeight: 600, fontSize: '1.25rem' },
      body1: { fontWeight: 400, fontSize: '1rem' },
      body2: { fontWeight: 500, fontSize: '0.875rem' },
      button: { fontWeight: 600, textTransform: 'none' }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            // THIS IS THE FIX
            fontFamily: ['Poppins', 'Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
            margin: 0,
            backgroundColor: baseTheme.palette.background.default,
            overflowX: 'hidden',
            scrollbarColor: `${baseTheme.palette.secondary.light} ${baseTheme.palette.background.paper}`,
            '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
              backgroundColor: baseTheme.palette.background.paper,
              width: '8px',
              height: '8px'
            },
            '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
              borderRadius: 8,
              backgroundColor: baseTheme.palette.secondary.light,
              minHeight: 24,
              border: `2px solid ${baseTheme.palette.background.paper}`
            },
            '&::-webkit-scrollbar-thumb:hover, & *::-webkit-scrollbar-thumb:hover': {
              backgroundColor: baseTheme.palette.secondary.main
            }
          }
        }
      },
      MuiLink: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            color: baseTheme.palette.primary.main,
            textDecoration: 'none',
            '&:hover': {
              color: baseTheme.palette.primary.dark,
              textDecoration: 'underline'
            }
          }
        }
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
          variant: 'contained'
        },
        styleOverrides: {
          root: {
            borderRadius: '8px',
            padding: '8px 22px',
            transition: 'all 0.3s ease'
          },
          containedPrimary: {
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: baseTheme.shadows[5]
            }
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            boxShadow: baseTheme.shadows[3],
            border: `1px solid ${baseTheme.palette.divider}`
          }
        }
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            border: `1px solid ${baseTheme.palette.divider}`,
            boxShadow: baseTheme.shadows[1]
          }
        }
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            backgroundColor: alpha(baseTheme.palette.grey[500], 0.05),
            color: baseTheme.palette.text.secondary,
            fontWeight: 500,
            fontSize: '12px',
            padding: '12px 24px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          },
          body: {
            fontSize: '14px',
            color: baseTheme.palette.text.primary,
            padding: '16px 24px'
          }
        }
      },
      MuiTabs: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${baseTheme.palette.divider}`
          },
          indicator: {
            height: '2px'
          }
        }
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 500,
            '&.Mui-selected': {
              fontWeight: 700
            }
          }
        }
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            border: `1px solid ${baseTheme.palette.divider}`,
            borderRadius: '12px !important',
            boxShadow: 'none',
            '&:before': { display: 'none' },
            '&.Mui-expanded': { boxShadow: baseTheme.shadows[3] }
          }
        }
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: baseTheme.palette.primary.main,
            borderRadius: '14px',
            border: 'none'
          }
        }
      },
      MuiPaginationItem: {
        styleOverrides: {
          root: {
            '&.Mui-selected': {
              backgroundColor: baseTheme.palette.primary.main,
              color: baseTheme.palette.common.white,
              '&:hover': { backgroundColor: baseTheme.palette.primary.dark }
            }
          }
        }
      }
    }
  });
};

export default getDesignTokens;
