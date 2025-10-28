import { createTheme, ThemeOptions } from '@mui/material/styles';
import { CustomThemeOptions } from './theme';

const commonThemeOptions: ThemeOptions & CustomThemeOptions = {
    shape: {
        borderRadius: 12,
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '2.5rem',
        },
        h2: {
            fontWeight: 600,
            fontSize: '2rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '1.75rem',
        },
        h4: {
            fontWeight: 600,
            fontSize: '1.5rem',
        },
        h5: {
            fontWeight: 600,
            fontSize: '1.25rem',
        },
        h6: {
            fontWeight: 600,
            fontSize: '1.1rem',
        },
    },
    components: {
        MuiButton: {
            variants: [
                {
                    props: { variant: 'danger' },
                    style: {
                        backgroundColor: '#d32f2f',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#c62828',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
                        },
                    },
                },
                {
                    props: { variant: 'primary', size: 'large' },
                    style: {
                        padding: '12px 24px',
                        fontSize: '1.1rem',
                    },
                },
            ],
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: 8,
                    fontWeight: 500,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                    },
                },
                contained: {
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    '&:hover': {
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation: {
                    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
};

export const lightTheme = createTheme({
    ...commonThemeOptions,
    palette: {
        mode: 'light',
        primary: {
            main: '#6366f1',
            light: '#818cf8',
            dark: '#4f46e5',
        },
        secondary: {
            main: '#ec4899',
            light: '#f472b6',
            dark: '#db2777',
        },
        danger: {
            main: '#ef4444',
            light: '#f87171',
            dark: '#dc2626',
            contrastText: '#fff',
        },
        background: {
            default: '#f8fafc',
            paper: '#ffffff',
        },
        text: {
            primary: '#1e293b',
            secondary: '#64748b',
        },
    },
});

export const darkTheme = createTheme({
    ...commonThemeOptions,
    palette: {
        mode: 'dark',
        primary: {
            main: '#818cf8',
            light: '#a5b4fc',
            dark: '#6366f1',
        },
        secondary: {
            main: '#f472b6',
            light: '#f9a8d4',
            dark: '#ec4899',
        },
        danger: {
            main: '#f87171',
            light: '#fca5a5',
            dark: '#ef4444',
            contrastText: '#fff',
        },
        background: {
            default: '#0f172a',
            paper: '#1e293b',
        },
        text: {
            primary: '#f1f5f9',
            secondary: '#cbd5e1',
        },
    },
});