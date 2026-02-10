import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Calendar } from "lucide-react";
import { festivals } from "@/lib/mockData";

const BrowseFestivals = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");

  const filtered = festivals.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || f.categories.includes(category);
    const matchesLocation = location === "all" || f.location.includes(location);
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="container py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-display font-bold text-primary">Browse Festivals</h1>
        <p className="text-muted-foreground">Discover film festivals accepting submissions worldwide</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search festivals..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-48"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Feature Film">Feature Film</SelectItem>
            <SelectItem value="Short Film">Short Film</SelectItem>
            <SelectItem value="Documentary">Documentary</SelectItem>
            <SelectItem value="Animation">Animation</SelectItem>
          </SelectContent>
        </Select>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="w-full md:w-48"><SelectValue placeholder="Location" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="USA">USA</SelectItem>
            <SelectItem value="France">France</SelectItem>
            <SelectItem value="Canada">Canada</SelectItem>
            <SelectItem value="Germany">Germany</SelectItem>
            <SelectItem value="Italy">Italy</SelectItem>
            <SelectItem value="India">India</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((festival) => (
          <Link key={festival.id} to={`/browse/${festival.id}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer h-full">
              <div className="h-44 overflow-hidden">
                <img src={festival.image} alt={festival.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <CardContent className="p-5 space-y-3">
                <h3 className="font-display font-semibold text-lg text-primary">{festival.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" /> {festival.location}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" /> Deadline: {new Date(festival.deadline).toLocaleDateString()}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {festival.categories.slice(0, 3).map((cat) => (
                    <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Badge className="bg-accent/10 text-accent-foreground border-accent/20">{festival.fee}</Badge>
                  <Button size="sm" variant="ghost" className="text-accent hover:text-accent/80">View Details →</Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg">No festivals found matching your criteria.</p>
          <Button variant="link" onClick={() => { setSearch(""); setCategory("all"); setLocation("all"); }}>Clear filters</Button>
        </div>
      )}
    </div>
  );
};

export default BrowseFestivals;
