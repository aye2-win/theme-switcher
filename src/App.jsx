import { Box, Typography, IconButton, Stack } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useThemeContext } from "./context/ThemeContext";

function App() {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Typography variant="h5" fontWeight={600}>
          Theme Switcher
        </Typography>

        <Typography variant="body1">
          Current: {mode}
        </Typography>

        <IconButton onClick={toggleTheme} size="large">
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Stack>
    </Box>
  );
}

export default App;