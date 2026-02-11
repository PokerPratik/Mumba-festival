import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { UserPlus, FolderPlus, Search, BarChart3, ArrowRight } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Create Your Account", desc: "Sign up for a free Mumba Festival account. Set up your filmmaker profile with your bio, photo, and filmography." },
  { icon: FolderPlus, title: "Add Your Project", desc: "Create a project for your film or screenplay. Add details like title, logline, genre, credits, and upload media." },
  { icon: Search, title: "Browse & Submit", desc: "Search thousands of festivals by category, location, and deadline. Submit to any festival with just a few clicks." },
  { icon: BarChart3, title: "Track Your Results", desc: "Monitor all your submissions from your dashboard. Get notifications when your status changes." },
];

const HowItWorks = () => (
  <div className="container py-16 space-y-16 max-w-4xl">
    <div className="text-center space-y-4">
      <h1 className="text-4xl font-display font-bold text-primary">How It Works</h1>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Mumba Festival makes it easy to submit your films to festivals. Here's how to get started.
      </p>
    </div>

    <div className="space-y-12">
      {steps.map((step, i) => (
        <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
          <div className="w-24 h-24 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
            <step.icon className="h-10 w-10 text-accent" />
          </div>
          <div className="text-center md:text-left space-y-2 flex-1">
            <div className="text-sm font-semibold text-accent uppercase tracking-wider">Step {i + 1}</div>
            <h2 className="text-2xl font-display font-bold text-primary">{step.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="text-center pt-8">
      <Link to="/signup">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8">
          Get Started Now <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  </div>
);

export default HowItWorks;
