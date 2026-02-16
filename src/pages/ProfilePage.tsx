import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Globe, Film } from "lucide-react";
import { projects } from "@/lib/mockData";
import { Input } from "@/components/ui/input";

const ProfilePage = () => {
  const { user } = useUser();

  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const handleSave = async () => {
    try {
      setLoading(true);

      const nameParts = fullName.trim().split(" ");

      await user.update({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
      });

      setEditing(false);
    } catch (error) {
      console.error(error);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-4xl">
      {/* Profile Card */}
      <Card>
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Profile Image */}
            <img
              src={user.imageUrl}
              alt={user.fullName || "Profile"}
              className="w-24 h-24 rounded-full object-cover border-4 border-accent/20"
            />

            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  {editing ? (
                    <Input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  ) : (
                    <h1 className="text-2xl font-display font-bold text-primary">
                      {user.fullName}
                    </h1>
                  )}

                  <p className="text-sm text-muted-foreground">
                    {user.primaryEmailAddress?.emailAddress}
                  </p>
                </div>

                {editing ? (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave} disabled={loading}>
                      {loading ? "Saving..." : "Save"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(true)}
                  >
                    Edit Profile
                  </Button>
                )}
              </div>

              {/* Optional Editable Fields */}
              <p className="text-muted-foreground">
                {bio || "Independent filmmaker passionate about cinema."}
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {location || "Not set"}
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" /> {website || "Not set"}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filmography */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display">Filmography</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-16 h-12 rounded object-cover"
              />
              <div className="flex-1">
                <p className="font-medium text-sm">{project.title}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Film className="h-3 w-3" /> {project.type} · {project.genre}{" "}
                  · {project.year}
                </p>
              </div>
              <Badge variant="secondary" className="text-xs">
                {project.runtime}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
