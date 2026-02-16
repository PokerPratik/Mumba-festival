import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RoleCheck = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    const role = user?.unsafeMetadata?.role;

    if (!role) {
      navigate("/home");
      return;
    }

    if (role === "filmmaker") {
      navigate("/dashboard");
      return;
    }

    if (role === "organizer") {
      navigate("/organizer-dashboard");
      return;
    }
  }, [isLoaded, isSignedIn, user, navigate]);

  return null;
};

export default RoleCheck;
