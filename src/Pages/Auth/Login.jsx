
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  Link,
} from "@mui/material";

import colors from "../../Theme/Colors";
import CustomInputBox from "../../Components/Common/customInputBox";
import Custombutton from "../../Components/Common/custombutton";

const Login = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: colors.background,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 2,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "380px",
          backgroundColor: colors.card,
          borderRadius: "18px",
          borderTop: `3px solid ${colors.primary}`,
          padding: "38px 30px",
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
          <Typography
            sx={{
              fontSize: "24px",
              fontWeight: 700,
              color: colors.text,
              mb: 0.5,
            }}
          >
            Welcome Back
          </Typography>

          <Typography
            sx={{
              fontSize: "12px",
              color: colors.text,
            }}
          >
            Sign in to continue to your dashboard
          </Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <CustomInputBox
            label="Email Address:"
            type="email"
            placeholder="Enter your email address"
          />
        </Box>

        <Box sx={{ mb: 1 }}>
          <CustomInputBox
            label="Password:"
            type="password"
            placeholder="Enter your password"
          />
        </Box>

        <Typography
          sx={{
            fontSize: "11px",
            color: "#555555",
            mb: 2,
          }}
        >
          Password must be at least 6 characters long.
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2.5,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                defaultChecked
                sx={{
                  color: colors.primary,
                  padding: "3px",
                  "&.Mui-checked": {
                    color: colors.primary,
                  },
                }}
              />
            }
            label={
              <Typography
                sx={{
                  fontSize: "12px",
                  color: colors.text,
                }}
              >
                Remember me for 30 days
              </Typography>
            }
            sx={{ m: 0 }}
          />

          <Link
            href="#"
            underline="none"
            sx={{
              fontSize: "12px",
              color: colors.primary,
            }}
          >
            Forgot password?
          </Link>
        </Box>

        <Custombutton>
          Sign In
        </Custombutton>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 2,
            gap: 0.5,
          }}
        >
          <Typography
            sx={{
              fontSize: "12px",
              color: colors.text,
            }}
          >
            New to WebTech Practice?
          </Typography>

          <Link
            href="#"
            underline="none"
            sx={{
              fontSize: "12px",
              color: colors.primary,
            }}
          >
            Create an account
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
