import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Loader } from "../components/Loader";

export const ProtectedRoutes = ({ children }) => {
  const { user, isLoading } = useSelector((state) => state.auth);

  if (isLoading) return <Loader />;

  if (!user) return <Navigate to="/login" replace />;

  return children;
};
