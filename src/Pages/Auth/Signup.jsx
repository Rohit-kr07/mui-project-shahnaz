
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import { colors } from "../../Theme/Colors";
import CustomInputBox from "../../Components/Common/customInputBox";
import CustomButton from "../../Components/Common/custombutton";

const Signup = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: colors.background,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "480px",
          backgroundColor: colors.card,
          borderTop: `4px solid ${colors.border}`,
          borderRadius: "20px",
          p: { xs: 3, sm: 4 },
          boxSizing: "border-box",
        }}
      >
        <Typography variant="h4" fontWeight={700}>
          Create your account
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, mb: 3 }}>
          Sign up to access the practice dashboard.
        </Typography>

    
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <CustomInputBox
              label="First name:"
              placeholder="Enter First Name"
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <CustomInputBox
              label="Last name:"
              placeholder="Enter Last Name"
            />
          </Box>
        </Box>

        <Box sx={{ mt: 2 }}>
          <CustomInputBox
            label="Email Address:"
            type="email"
            placeholder="Enter your email address"
          />
        </Box>

        
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
            mt: 2,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <CustomInputBox
              label="Password:"
              type="password"
              placeholder="Enter Password"
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <CustomInputBox
              label="Confirm Password:"
              type="password"
              placeholder="Confirm Password"
            />
          </Box>
        </Box>

        <Typography variant="caption" sx={{ display: "block", mt: 1 }}>
          Use at least 8 characters, with a letter & number.
        </Typography>

   
        <FormControlLabel
          sx={{ mt: 1 }}
          control={<Checkbox color="primary" size="small" />}
          label="I agree to the Terms"
        />

        <Box sx={{ mt: 1 }}>
          <CustomButton type="button">
            Create Account
          </CustomButton>
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 2, textAlign: "center" }}
        >
          Already have an account?{" "}
          <Typography
            component="a"
            href="/login"
            sx={{
              color: "primary.main",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Sign in
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;
