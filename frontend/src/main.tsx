import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import "./index.css";
import Placeholder from "./pages/Placeholder";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Cashiers from "./pages/Cashiers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
            <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
            <Route path="/cashier-accounts" element={<Cashiers />} />
          </Route>
          <Route element={<ProtectedRoute roles={["ADMIN", "CASHIER"]} />}>
            <Route path="/cashier" element={<Placeholder title="Sales" />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);