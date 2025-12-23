import { BrowserRouter } from "react-router-dom";
import useDevice from "./hooks/useDevice";
import DesktopRoutes from "./routes/DesktopRoutes";
import MobileRoutes from "./routes/MobileRoutes";

function App() {
  const { isMobile } = useDevice();

  return (
    <BrowserRouter>
      {isMobile ? <MobileRoutes /> : <DesktopRoutes />}
    </BrowserRouter>
  );
}

export default App;
