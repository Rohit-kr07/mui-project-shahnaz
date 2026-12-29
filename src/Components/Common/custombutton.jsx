
import Button from "@mui/material/Button";
import { colors } from "../../Theme/Colors";

const Custombutton = ({ children, ...props }) => {
  return (
    <Button
      variant="contained"
      fullWidth
      disableElevation
      sx={{
        backgroundColor: colors.primary,
        color: colors.white,
        borderRadius: "12px",
        height: "40px",
        fontSize: "14px",
        fontWeight: 700,
        textTransform: "none",
        padding: "8px 15px",

        "&:hover": {
          backgroundColor: "#3AAFA7",
        },
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default Custombutton;
