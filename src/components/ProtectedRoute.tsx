import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import { useEffect } from "react";

interface Props {
  children: JSX.Element;
  requiredRole?: string;
}

const ProtectedRoute = ({ children, requiredRole }: Props) => {
  const { isLoaded, isSignedIn, user } = useUser();

  useEffect(() => {
    if (user) {
      user.reload();
    }
  }, [user]);

  if (!isLoaded) return <div>Loading...</div>;

  // 🔓 Not logged in → go to /home
  if (!isSignedIn) {
    return <Navigate to="/home" replace />;
  }

  const role = user?.unsafeMetadata?.role;

  // 🚨 No role → onboarding
  if (!role) {
    return <Navigate to="/onboarding" replace />;
  }

  // 🚨 Wrong role → home
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default ProtectedRoute;
