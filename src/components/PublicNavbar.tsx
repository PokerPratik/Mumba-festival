import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logo from "@/assets/logo.jpeg";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/clerk-react";

const PublicNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Mumba Festival Logo"
            className="h-9 w-9 rounded object-cover"
          />
          <span className="text-xl font-bold text-primary">Mumba Festival</span>
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/browse"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Browse Festivals
          </Link>

          <Link
            to="/how-it-works"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            How It Works
          </Link>

          <SignedOut>
            {/* LOGIN */}
            <SignInButton mode="modal" forceRedirectUrl="/onboarding">
              <Button variant="outline" size="sm">
                Log In
              </Button>
            </SignInButton>

            {/* SIGNUP */}
            <SignUpButton mode="modal" forceRedirectUrl="/onboarding">
              <Button size="sm" className="bg-accent text-accent-foreground">
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/home" />
          </SignedIn>
        </nav>

        {/* ================= MOBILE TOGGLE ================= */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-3">
          <Link to="/browse" onClick={() => setMobileOpen(false)}>
            Browse Festivals
          </Link>

          <Link to="/how-it-works" onClick={() => setMobileOpen(false)}>
            How It Works
          </Link>

          <SignedOut>
            <SignInButton mode="modal" forceRedirectUrl="/onboarding">
              <Button variant="outline" size="sm">
                Log In
              </Button>
            </SignInButton>

            <SignUpButton mode="modal" forceRedirectUrl="/onboarding">
              <Button size="sm" className="bg-accent">
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
