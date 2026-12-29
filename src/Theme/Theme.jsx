import { createTheme } from "@mui/material/styles";
import { colors } from "./Colors";
import { typography } from "./typography";

const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary,
    },
    background: {
      default: colors.background,
      paper: colors.card,
    },
    text: {
      primary: colors.text,
    },
  },

  typography: typography,

  shape: {
    borderRadius: 15,
  },
});

export default theme;