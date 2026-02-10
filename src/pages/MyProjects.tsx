import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Film } from "lucide-react";
import { projects } from "@/lib/mockData";

const MyProjects = () => (
  <div className="p-6 md:p-8 space-y-8 max-w-7xl">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-display font-bold text-primary">My Projects</h1>
        <p className="text-muted-foreground text-sm">Manage your films and screenplays</p>
      </div>
      <Link to="/dashboard/projects/create">
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Plus className="h-4 w-4 mr-2" /> New Project
        </Button>
      </Link>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
          <div className="h-40 overflow-hidden">
            <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <CardContent className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display font-semibold text-lg text-primary">{project.title}</h3>
              <Badge variant="secondary" className="text-xs shrink-0">{project.year}</Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Film className="h-3.5 w-3.5" /> {project.type} · {project.genre}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">{project.logline}</p>
            <p className="text-xs text-muted-foreground">Director: {project.director} · {project.runtime}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

export default MyProjects;
