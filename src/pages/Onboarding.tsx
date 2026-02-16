import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Onboarding = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSelectRole = async (role: string) => {
    setLoading(true);

    await fetch("http://localhost:5000/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clerkId: user?.id,
        role,
      }),
    });

    if (role === "filmmaker") {
      navigate("/dashboard");
    } else {
      navigate("/organizer-dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8 space-y-6 text-center">
          <h1 className="text-2xl font-bold">Welcome to Mumba Festival 🎬</h1>
          <p>Select your role to continue</p>

          <div className="grid gap-4">
            <Button
              onClick={() => handleSelectRole("filmmaker")}
              disabled={loading}
              className="h-14"
            >
              🎬 I am a Filmmaker
            </Button>

            <Button
              variant="outline"
              onClick={() => handleSelectRole("organizer")}
              disabled={loading}
              className="h-14"
            >
              🎪 I am a Festival Organizer
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
