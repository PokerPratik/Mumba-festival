import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Film, Users, Trophy, Globe, ArrowRight, Star, Quote } from "lucide-react";
import { festivals, testimonials } from "@/lib/mockData";

const HomePage = () => {
  const featuredFestivals = festivals.filter((f) => f.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
        </div>
        <div className="container relative py-24 md:py-36 text-center space-y-6">
          <Badge className="bg-accent text-accent-foreground border-0 px-4 py-1.5 text-sm font-medium">
            #1 Film Submission Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight max-w-3xl mx-auto">
            Submit Your Film to <span className="text-accent">Festivals Worldwide</span>
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Discover thousands of film festivals, submit your projects, and track your success — all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link to="/signup">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8">
                Submit Your Film <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/browse">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                Browse Festivals
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-background">
        <div className="container py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Globe, stat: "12,000+", label: "Festivals" },
            { icon: Film, stat: "500K+", label: "Filmmakers" },
            { icon: Trophy, stat: "1M+", label: "Submissions" },
            { icon: Users, stat: "150+", label: "Countries" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <item.icon className="h-6 w-6 text-accent" />
              <span className="text-2xl md:text-3xl font-bold font-display text-primary">{item.stat}</span>
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Festivals */}
      <section className="container py-16 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-display font-bold text-primary">Featured Festivals</h2>
          <p className="text-muted-foreground">Explore top film festivals accepting submissions now</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredFestivals.map((festival) => (
            <Link key={festival.id} to={`/browse/${festival.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img src={festival.image} alt={festival.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <CardContent className="p-5 space-y-3">
                  <h3 className="font-display font-semibold text-lg text-primary">{festival.name}</h3>
                  <p className="text-sm text-muted-foreground">{festival.location}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Deadline: {new Date(festival.deadline).toLocaleDateString()}</span>
                    <Badge className="bg-accent/10 text-accent-foreground border-accent/20">{festival.fee}</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center pt-4">
          <Link to="/browse">
            <Button variant="outline" size="lg">View All Festivals <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted py-16">
        <div className="container space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-display font-bold text-primary">How It Works</h2>
            <p className="text-muted-foreground">Get started in just a few simple steps</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Create Account", desc: "Sign up for free and set up your filmmaker profile." },
              { step: "02", title: "Add Your Project", desc: "Upload your film details, credits, and media." },
              { step: "03", title: "Browse & Submit", desc: "Find festivals and submit with a few clicks." },
              { step: "04", title: "Track Results", desc: "Monitor your submission status in real time." },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-lg font-bold font-display mx-auto">
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-primary text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container py-16 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-display font-bold text-primary">What Filmmakers Say</h2>
          <p className="text-muted-foreground">Trusted by filmmakers and festival organizers worldwide</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="p-6 space-y-4">
              <Quote className="h-6 w-6 text-accent" />
              <p className="text-sm text-muted-foreground italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl font-display font-bold">Ready to Share Your Story?</h2>
          <p className="opacity-80 max-w-lg mx-auto">Join 500,000+ filmmakers submitting to festivals worldwide.</p>
          <Link to="/signup">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8">
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
