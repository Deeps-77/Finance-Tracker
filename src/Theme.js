import { createTheme, alpha } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#00C853',
      light: '#5EFC82',
      dark: '#009624',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#00B8D4',
      light: '#62EBFF',
      dark: '#0088A3',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F0F4F8',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
      disabled: '#94A3B8',
    },
    success: { main: '#00C853', light: '#E8FFF0' },
    error: { main: '#F43F5E', light: '#FFF0F3' },
    warning: { main: '#F59E0B', light: '#FFFBEB' },
    info: { main: '#00B8D4', light: '#E0FAFE' },
    divider: 'rgba(0,0,0,0.06)',
  },
  typography: {
    fontFamily: '"DM Sans", "Outfit", system-ui, sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.03em' },
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500, letterSpacing: '0' },
    subtitle2: { fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.04em', textTransform: 'uppercase' },
    body1: { fontWeight: 400, lineHeight: 1.6 },
    body2: { fontWeight: 400, fontSize: '0.8125rem' },
    button: { fontWeight: 700, letterSpacing: '0.01em', textTransform: 'none' },
    caption: { fontWeight: 500, fontSize: '0.7rem', letterSpacing: '0.03em' },
  },
  shape: { borderRadius: 16 },
  shadows: [
    'none',
    '0 1px 2px rgba(0,0,0,0.04)',
    '0 2px 6px rgba(0,0,0,0.06)',
    '0 4px 12px rgba(0,0,0,0.08)',
    '0 6px 20px rgba(0,0,0,0.08)',
    '0 8px 28px rgba(0,0,0,0.10)',
    '0 12px 36px rgba(0,0,0,0.10)',
    '0 16px 44px rgba(0,0,0,0.12)',
    '0 20px 52px rgba(0,0,0,0.12)',
    '0 24px 60px rgba(0,0,0,0.14)',
    '0 28px 68px rgba(0,0,0,0.14)',
    '0 32px 76px rgba(0,0,0,0.16)',
    '0 36px 84px rgba(0,0,0,0.16)',
    '0 40px 90px rgba(0,0,0,0.18)',
    '0 44px 96px rgba(0,0,0,0.18)',
    '0 48px 100px rgba(0,0,0,0.20)',
    '0 52px 104px rgba(0,0,0,0.20)',
    '0 56px 108px rgba(0,0,0,0.22)',
    '0 60px 112px rgba(0,0,0,0.22)',
    '0 64px 116px rgba(0,0,0,0.24)',
    '0 68px 120px rgba(0,0,0,0.24)',
    '0 72px 124px rgba(0,0,0,0.26)',
    '0 76px 128px rgba(0,0,0,0.26)',
    '0 80px 132px rgba(0,0,0,0.28)',
    '0 84px 136px rgba(0,0,0,0.28)',
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { background: #F0F4F8; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 99px; }
      `,
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 22px',
          fontSize: '0.875rem',
          fontWeight: 700,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        contained: {
          '&:hover': { transform: 'translateY(-1px)', boxShadow: '0 6px 20px rgba(0,200,83,0.3)' },
          transition: 'all 0.2s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.04)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#F8FAFC',
            '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' },
            '&:hover fieldset': { borderColor: '#00C853' },
            '&.Mui-focused fieldset': { borderColor: '#00C853', borderWidth: 2 },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600, fontSize: '0.7rem' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
          boxShadow: '0 24px 80px rgba(0,0,0,0.16)',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          margin: '2px 8px',
          padding: '10px 12px',
          '&.Mui-selected': {
            backgroundColor: alpha('#00C853', 0.12),
            color: '#009624',
            '&:hover': { backgroundColor: alpha('#00C853', 0.16) },
            '& .MuiListItemIcon-root': { color: '#009624' },
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          borderRadius: 8,
          fontSize: '0.75rem',
          fontWeight: 500,
          backgroundColor: '#1E293B',
        },
      },
    },
  },
});

export default theme;   