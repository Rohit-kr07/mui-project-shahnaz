
import {Box,AppBar, Typography } from "@mui/material";
import  colors  from "../../Theme/Colors";

const Header = () => {
  return (
  
      <AppBar
        position="static"
        sx={{
          width: "100%",
          height: "70px",
          backgroundColor: colors.secondary.dark,
          display: "flex",
          justifyContent: "flex-start",
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            padding: "20px",
          }}
        >
          <Typography
            sx={{
              color: colors.white,
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            WebTech Practice
          </Typography>
        </Box>
      </AppBar>
  
  );
};

export default Header;
