import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Hamin from "./pages/Hamin.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Hamin" element={<Hamin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
