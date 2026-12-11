import { Routes, Route } from "react-router-dom";
import SystemStatus from "../pages/SystemStatus.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<SystemStatus />} />
    </Routes>
  );
}
