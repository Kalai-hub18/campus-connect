
import {React} from "react";
import { AppBar, Toolbar, IconButton, Box, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { FaUserCircle } from "react-icons/fa";

export default function Header({ handleDrawerOpen, open, user }) {
  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: "#1976d2",
      }}
    >
      <Toolbar>
        {/* Menu Icon (left) */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={handleDrawerOpen}
          edge="start"
          sx={{ mr: 2, ...(open && { display: "none" }) }}
        >
          <MenuIcon />
        </IconButton>

        {/* Spacer pushes user info to right */}
        <Box sx={{ flexGrow: 1 }} />

        {/* User Info (right) */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FaUserCircle style={{ fontSize: 28 }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
            {user?.first_name || "User"}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
