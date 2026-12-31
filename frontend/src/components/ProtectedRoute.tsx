import { Navigate, Outlet } from "react-router";
import { homeFor, useAuth, type User } from "../context/AuthContext";

export default function ProtectedRoute({ roles }: { roles: User["role"][] }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="p-8">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={homeFor(user.role)} replace />;
  return <Outlet />;
}