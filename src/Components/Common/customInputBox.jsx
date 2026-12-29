
import { useId } from "react";
import { Box, TextField, Typography } from "@mui/material";
import { colors } from "../../Theme/Colors";

const CustomInputBox = ({
  label,
  type = "text",
  placeholder,
  id,
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Typography
        component="label"
        htmlFor={inputId}
        sx={{
          display: "block",
          fontSize: "14px",
          fontWeight: 700,
          mb: 1,
        }}
      >
        {label}
      </Typography>

      <TextField
        id={inputId}
        type={type}
        placeholder={placeholder}
        fullWidth
        variant="outlined"
        size="small"
        sx={{
          "& .MuiOutlinedInput-root": {
            backgroundColor: colors.input,
            borderRadius: "12px",
            height: "42px",

            "& fieldset": {
              borderColor: colors.border,
            },

            "&.Mui-focused fieldset": {
              borderColor: colors.primary,
            },
          },

          "& .MuiInputBase-input": {
            fontSize: "13px",
            padding: "10px 14px",
          },
        }}
        {...props}
      />
    </Box>
  );
};

export default CustomInputBox;
