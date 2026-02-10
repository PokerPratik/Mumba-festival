import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Globe, Calendar, Film } from "lucide-react";
import { mockUser, projects } from "@/lib/mockData";

const ProfilePage = () => (
  <div className="p-6 md:p-8 space-y-8 max-w-4xl">
    <Card>
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <img src={mockUser.avatar} alt={mockUser.name} className="w-24 h-24 rounded-full object-cover border-4 border-accent/20" />
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-display font-bold text-primary">{mockUser.name}</h1>
                <p className="text-sm text-muted-foreground">Member since {mockUser.memberSince}</p>
              </div>
              <Button variant="outline" size="sm">Edit Profile</Button>
            </div>
            <p className="text-muted-foreground">{mockUser.bio}</p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {mockUser.location}</span>
              <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5" /> {mockUser.website}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle className="font-display">Filmography</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors">
            <img src={project.thumbnail} alt={project.title} className="w-16 h-12 rounded object-cover" />
            <div className="flex-1">
              <p className="font-medium text-sm">{project.title}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Film className="h-3 w-3" /> {project.type} · {project.genre} · {project.year}
              </p>
            </div>
            <Badge variant="secondary" className="text-xs">{project.runtime}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  </div>
);

export default ProfilePage;
