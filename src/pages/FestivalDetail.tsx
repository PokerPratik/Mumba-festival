import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Calendar, DollarSign, ArrowLeft, CheckCircle } from "lucide-react";
import { festivals } from "@/lib/mockData";

const FestivalDetail = () => {
  const { id } = useParams();
  const festival = festivals.find((f) => f.id === id);

  if (!festival) {
    return (
      <div className="container py-16 text-center">
        <p className="text-lg text-muted-foreground">Festival not found.</p>
        <Link to="/browse"><Button variant="link">Back to Browse</Button></Link>
      </div>
    );
  }

  return (
    <div className="container py-10 space-y-8 max-w-4xl">
      <Link to="/browse" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Festivals
      </Link>

      <div className="rounded-xl overflow-hidden h-64 md:h-80">
        <img src={festival.image} alt={festival.name} className="w-full h-full object-cover" />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-primary">{festival.name}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {festival.location}</span>
          <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Deadline: {new Date(festival.deadline).toLocaleDateString()}</span>
          <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> Entry Fee: {festival.fee}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {festival.categories.map((cat) => (
            <Badge key={cat} variant="secondary">{cat}</Badge>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader><CardTitle className="font-display">About</CardTitle></CardHeader>
          <CardContent><p className="text-muted-foreground leading-relaxed">{festival.description}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="font-display">Rules</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {festival.rules.split(". ").map((rule, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span>{rule.endsWith(".") ? rule : rule + "."}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
        <Link to="/login">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8">
            Submit Your Film
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FestivalDetail;
