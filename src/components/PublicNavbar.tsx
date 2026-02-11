import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logo from "@/assets/logo.jpeg";

const PublicNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="MIFF Logo" className="h-9 w-9 rounded object-cover" />
          <span className="text-xl font-bold font-display text-primary">Mumba Festival</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/browse" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Browse Festivals
          </Link>
          <Link to="/how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </Link>
          <Link to="/login">
            <Button variant="outline" size="sm">Log In</Button>
          </Link>
          <Link to="/signup">
            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-3">
          <Link to="/browse" className="block text-sm font-medium py-2" onClick={() => setMobileOpen(false)}>Browse Festivals</Link>
          <Link to="/how-it-works" className="block text-sm font-medium py-2" onClick={() => setMobileOpen(false)}>How It Works</Link>
          <div className="flex gap-2 pt-2">
            <Link to="/login" onClick={() => setMobileOpen(false)}><Button variant="outline" size="sm">Log In</Button></Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)}><Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
