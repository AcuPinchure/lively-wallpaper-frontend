import { ThemeProvider, CssBaseline } from "@mui/material";
import Layout from "./components/Layout";
import theme from "./styles/theme";
import "./styles/app.css";
import "./styles/laefletOverwrite.css";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout />
    </ThemeProvider>
  );
}

export default App;
