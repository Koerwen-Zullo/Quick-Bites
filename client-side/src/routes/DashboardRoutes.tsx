import { Route, Routes } from "react-router-dom";
import PasswordManagerPage from "../pages/dashboard/PasswordManagerPage";
import { PasswordProvider } from "../context/passwordContext";
export default function DashboardRoutes() {
  return (
    <Routes>
      <Route
        path="home"
        element={
          <PasswordProvider>
            <PasswordManagerPage />
          </PasswordProvider>
        }
      />
    </Routes>
  );
}
