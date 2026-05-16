import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7c3aed",
      light: "#a78bfa",
      dark: "#6d28d9",
      50: "#f3e8ff",
      100: "#e9d5ff",
      200: "#d8b4fe",
      300: "#c084fc",
      400: "#a855f7",
      500: "#9333ea",
      600: "#7c3aed",
      700: "#6d28d9",
      800: "#5b21b6",
      900: "#4c1d95",
    },
    secondary: {
      main: "#0ea5e9",
      light: "#38bdf8",
      dark: "#0284c7",
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
    text: {
      primary: "#f1f5f9",
      secondary: "#cbd5e1",
      disabled: "#64748b",
    },
    divider: "#334155",
    success: {
      main: "#10b981",
      light: "#6ee7b7",
      dark: "#059669",
    },
    warning: {
      main: "#f59e0b",
      light: "#fbbf24",
      dark: "#d97706",
    },
    error: {
      main: "#ef4444",
      light: "#fca5a5",
      dark: "#dc2626",
    },
    info: {
      main: "#06b6d4",
      light: "#22d3ee",
      dark: "#0891b2",
    },
  },
  typography: {
    fontFamily:
      '"Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      color: "#f1f5f9",
      letterSpacing: "-0.02em",
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 700,
      color: "#f1f5f9",
      letterSpacing: "-0.01em",
    },
    h3: {
      fontSize: "1.75rem",
      fontWeight: 600,
      color: "#f1f5f9",
    },
    h4: {
      fontSize: "1.5rem",
      fontWeight: 600,
      color: "#f1f5f9",
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 500,
      color: "#f1f5f9",
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 500,
      color: "#cbd5e1",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
      color: "#f1f5f9",
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.43,
      color: "#cbd5e1",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.01em",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "linear-gradient(135deg, #7c3aed 0%, #0ea5e9 100%)",
          boxShadow: "0px 4px 20px rgba(124, 58, 237, 0.3)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          padding: "10px 24px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          textTransform: "none",
          letterSpacing: "0.01em",
        },
        contained: {
          boxShadow: "0px 2px 8px rgba(124, 58, 237, 0.3)",
          "&:hover": {
            boxShadow: "0px 8px 24px rgba(124, 58, 237, 0.4)",
            transform: "translateY(-2px)",
          },
        },
        outlined: {
          borderColor: "#7c3aed",
          color: "#a78bfa",
          "&:hover": {
            backgroundColor: "rgba(124, 58, 237, 0.1)",
            borderColor: "#a78bfa",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          backgroundColor: "#1e293b",
          border: "1px solid #334155",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.3)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: "0px 12px 32px rgba(124, 58, 237, 0.2)",
            borderColor: "#7c3aed",
            transform: "translateY(-4px)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
            backgroundColor: "#0f172a",
            border: "1px solid #334155",
            transition: "all 0.3s ease",
            "&:hover": {
              borderColor: "#7c3aed",
            },
            "&.Mui-focused": {
              borderColor: "#7c3aed",
              boxShadow: "0px 0px 0px 3px rgba(124, 58, 237, 0.1)",
            },
          },
          "& .MuiInputBase-input": {
            color: "#f1f5f9",
            "&::placeholder": {
              color: "#64748b",
              opacity: 0.7,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: "20px",
          backgroundColor: "rgba(124, 58, 237, 0.2)",
          border: "1px solid rgba(124, 58, 237, 0.3)",
          color: "#a78bfa",
          fontWeight: 500,
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "rgba(124, 58, 237, 0.3)",
            borderColor: "#7c3aed",
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#1e293b",
          borderRight: "1px solid #334155",
          boxShadow: "2px 0px 8px rgba(0, 0, 0, 0.3)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#1e293b",
          borderColor: "#334155",
          backgroundImage: "none",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: "#1e293b",
          border: "1px solid #334155",
          boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.3)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          color: "#f1f5f9",
          "&:hover": {
            backgroundColor: "rgba(124, 58, 237, 0.15)",
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(124, 58, 237, 0.25)",
            "&:hover": {
              backgroundColor: "rgba(124, 58, 237, 0.35)",
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#334155",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#7c3aed",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#7c3aed",
            boxShadow: "0px 0px 0px 3px rgba(124, 58, 237, 0.1)",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#0f172a",
          color: "#f1f5f9",
          borderRadius: "10px",
          "& fieldset": {
            borderColor: "#334155",
          },
          "&:hover fieldset": {
            borderColor: "#7c3aed",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#7c3aed",
          },
        },
        input: {
          color: "#f1f5f9",
          "&::placeholder": {
            color: "#64748b",
            opacity: 0.7,
          },
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: "#1e293b",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#334155",
          color: "#f1f5f9",
        },
        head: {
          backgroundColor: "rgba(124, 58, 237, 0.1)",
          fontWeight: 700,
          color: "#a78bfa",
          borderColor: "#334155",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "rgba(124, 58, 237, 0.05)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "rgba(124, 58, 237, 0.1)",
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#cbd5e1",
          "&.Mui-focused": {
            color: "#7c3aed",
          },
        },
      },
    },
  },
});

export default theme;
