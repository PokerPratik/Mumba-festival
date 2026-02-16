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
import { Button } from "@/components/ui/button";
import { Film, Users, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/* MOCK DATA — replace later with MySQL data */
const festivals = [
  { id: 1, name: "Mumbai International Film Fest", status: "approved" },
  { id: 2, name: "Short Film Carnival", status: "pending" },
];

const submissions = [
  {
    id: 1,
    projectTitle: "The Last Horizon",
    filmmaker: "John Smith",
    festival: "Mumbai International Film Fest",
    status: "pending",
  },
  {
    id: 2,
    projectTitle: "Echoes in Rain",
    filmmaker: "Sarah Lee",
    festival: "Short Film Carnival",
    status: "accepted",
  },
];

const statusColor: Record<string, string> = {
  pending: "bg-warning/10 text-warning border-warning/20",
  accepted: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const OrganizerDashboard = () => {
  const { user } = useUser();

  const totalFestivals = festivals.length;
  const totalSubmissions = submissions.length;
  const pendingReviews = submissions.filter(
    (s) => s.status === "pending",
  ).length;

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl">
      {/* Welcome Section */}
      <div className="bg-primary text-primary-foreground rounded-xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold">
          Welcome Organizer, {user?.firstName || "User"} 🎪
        </h1>
        <p className="opacity-80 mt-1">
          Manage your festivals and review submissions.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <Film className="h-6 w-6 text-primary" />
            <div>
              <p className="text-2xl font-bold">{totalFestivals}</p>
              <p className="text-xs text-muted-foreground">Your Festivals</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <Users className="h-6 w-6 text-info" />
            <div>
              <p className="text-2xl font-bold">{totalSubmissions}</p>
              <p className="text-xs text-muted-foreground">Total Submissions</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <Clock className="h-6 w-6 text-warning" />
            <div>
              <p className="text-2xl font-bold">{pendingReviews}</p>
              <p className="text-xs text-muted-foreground">Pending Reviews</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Festival Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Filmmaker</TableHead>
                <TableHead>Festival</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {submissions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell>{sub.projectTitle}</TableCell>
                  <TableCell>{sub.filmmaker}</TableCell>
                  <TableCell>{sub.festival}</TableCell>
                  <TableCell>
                    <Badge className={cn("text-xs", statusColor[sub.status])}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="space-x-2">
                    <Button size="sm" variant="default">
                      Accept
                    </Button>
                    <Button size="sm" variant="destructive">
                      Reject
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizerDashboard;
