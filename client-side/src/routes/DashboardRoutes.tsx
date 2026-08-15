import { Route, Routes } from "react-router-dom";
import PasswordManagerPage from "../pages/dashboard/PasswordManagerPage";
export default function DashboardRoutes() {
  return (
    <Routes>
      <Route path="home" element={<PasswordManagerPage />} />
    </Routes>
  );
}
