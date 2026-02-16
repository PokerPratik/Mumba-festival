import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RoleCheck = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    fetch("http://localhost:5000/api/check-role", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ clerkId: user.id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.role) {
          navigate("/onboarding");
        }
      });
  }, [isLoaded, isSignedIn]);

  return null;
};

export default RoleCheck;
