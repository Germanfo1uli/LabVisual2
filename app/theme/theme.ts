import { createTheme, ThemeOptions } from '@mui/material/styles';
import { CustomThemeOptions } from '../types/theme';

const themeOptions: ThemeOptions & CustomThemeOptions = {
    palette: {
        primary: {
            main: '#6366F1',
            light: '#818CF8',
            dark: '#4F46E5',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#EC4899',
            light: '#F472B6',
            dark: '#DB2777',
            contrastText: '#FFFFFF',
        },
        danger: {
            main: '#EF4444',
            light: '#F87171',
            dark: '#DC2626',
            contrastText: '#FFFFFF',
        },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '2.5rem',
            background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
        },
        h3: {
            fontWeight: 600,
            color: '#1E293B',
        },
        h5: {
            fontWeight: 600,
            color: '#334155',
        },
        h6: {
            fontWeight: 500,
            color: '#475569',
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            variants: [
                {
                    props: { variant: 'danger' },
                    style: {
                        background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                        color: '#FFFFFF',
                        boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.3)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
                            boxShadow: '0 6px 20px 0 rgba(220, 38, 38, 0.4)',
                        },
                    },
                },
            ],
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 8,
                    transition: 'all 0.2s ease-in-out',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    },
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    },
                },
                containedSecondary: {
                    background: 'linear-gradient(135deg, #EC4899 0%, #F59E0B 100%)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #DB2777 0%, #D97706 100%)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    border: '1px solid #E2E8F0',
                    background: 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                    fontSize: '0.75rem',
                },
                outlinedPrimary: {
                    borderColor: '#6366F1',
                    color: '#6366F1',
                    backgroundColor: '#EEF2FF',
                },
                outlinedWarning: {
                    borderColor: '#F59E0B',
                    color: '#D97706',
                    backgroundColor: '#FEF3C7',
                },
                outlinedError: {
                    borderColor: '#EF4444',
                    color: '#DC2626',
                    backgroundColor: '#FEE2E2',
                },
            },
        },
        MuiSwitch: {
            styleOverrides: {
                switchBase: {
                    color: '#94A3B8',
                    '&.Mui-checked': {
                        color: '#10B981',
                    },
                    '&.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#10B981',
                    },
                },
                track: {
                    backgroundColor: '#CBD5E1',
                },
            },
        },
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    border: 'none',
                    '& .MuiDataGrid-cell': {
                        borderBottom: '1px solid #F1F5F9',
                    },
                    '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: '#F8FAFC',
                        borderBottom: '2px solid #E2E8F0',
                        fontWeight: 600,
                    },
                    '& .MuiDataGrid-row': {
                        '&:hover': {
                            backgroundColor: '#F8FAFC',
                        },
                    },
                },
            },
        },
        MuiAvatar: {
            styleOverrides: {
                root: {
                    background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                    fontWeight: 600,
                },
            },
        },
    },
};

export const theme = createTheme(themeOptions);