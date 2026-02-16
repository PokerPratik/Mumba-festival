import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FolderOpen, Send, CheckCircle, Clock, Star } from "lucide-react";
import { submissions, projects, festivals } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const statusColor: Record<string, string> = {
  Pending: "bg-warning/10 text-warning border-warning/20",
  "Under Review": "bg-info/10 text-info border-info/20",
  Accepted: "bg-success/10 text-success border-success/20",
  Rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const Dashboard = () => {
  const { user } = useUser();

  const accepted = submissions.filter((s) => s.status === "Accepted").length;
  const pending = submissions.filter(
    (s) => s.status === "Pending" || s.status === "Under Review",
  ).length;

  const summaryCards = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderOpen,
      color: "text-primary",
    },
    {
      title: "Active Submissions",
      value: submissions.length,
      icon: Send,
      color: "text-info",
    },
    {
      title: "Accepted",
      value: accepted,
      icon: CheckCircle,
      color: "text-success",
    },
    { title: "Pending", value: pending, icon: Clock, color: "text-warning" },
  ];

  const recommended = festivals.filter((f) => !f.featured).slice(0, 3);

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl">
      {/* Welcome */}
      <div className="bg-primary text-primary-foreground rounded-xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold">
          Welcome back, {user?.fullName || user?.firstName || "User"}!
        </h1>
        <p className="opacity-80 mt-1">
          Here's an overview of your film submissions.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("p-2.5 rounded-lg bg-muted", card.color)}>
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold font-display">{card.value}</p>
                <p className="text-xs text-muted-foreground">{card.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Submissions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-display">Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Festival</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.slice(0, 5).map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">
                      {sub.festivalName}
                    </TableCell>
                    <TableCell>{sub.projectTitle}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(sub.dateSubmitted).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("text-xs", statusColor[sub.status])}>
                        {sub.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Link
              to="/dashboard/submissions"
              className="text-sm text-accent font-medium hover:underline mt-4 inline-block"
            >
              View all submissions →
            </Link>
          </CardContent>
        </Card>

        {/* Recommended */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Star className="h-4 w-4 text-accent" /> Recommended
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommended.map((f) => (
              <Link
                key={f.id}
                to={`/browse/${f.id}`}
                className="block p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <p className="font-medium text-sm">{f.name}</p>
                <p className="text-xs text-muted-foreground">{f.location}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Deadline: {new Date(f.deadline).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
