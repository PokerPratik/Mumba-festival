import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Onboarding = () => {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // ✅ Auto redirect if role already exists
  useEffect(() => {
    if (!isLoaded) return;

    const role = user?.unsafeMetadata?.role;

    if (role === "filmmaker") {
      navigate("/dashboard");
    } else if (role === "organizer") {
      navigate("/organizer-dashboard");
    }
  }, [isLoaded, user, navigate]);

  const handleSelectRole = async (role: string) => {
    if (!user) return;

    setLoading(true);

    try {
      // Save role in backend
      const response = await fetch("http://127.0.0.1:5000/api/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clerkId: user.id,
          name: user.fullName,
          email: user.primaryEmailAddress?.emailAddress,
          role: role,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save user");
      }

      // Save role in Clerk metadata
      await user.update({
        unsafeMetadata: { role },
      });

      // Navigate
      if (role === "filmmaker") {
        navigate("/dashboard");
      } else {
        navigate("/organizer-dashboard");
      }
    } catch (error) {
      console.error("Server Error:", error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Simple loading screen
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8 space-y-6 text-center">
          <h1 className="text-2xl font-bold">Welcome to Mumba Festival 🎬</h1>

          <p>Select your role to continue</p>

          <div className="grid gap-4">
            <Button
              onClick={() => handleSelectRole("filmmaker")}
              disabled={loading}
            >
              {loading ? "Processing..." : "🎬 I am a Filmmaker"}
            </Button>

            <Button
              variant="outline"
              onClick={() => handleSelectRole("organizer")}
              disabled={loading}
            >
              {loading ? "Processing..." : "🎪 I am a Festival Organizer"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
