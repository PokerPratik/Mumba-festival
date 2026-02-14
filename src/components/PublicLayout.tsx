import { Outlet, Link } from "react-router-dom";
import PublicNavbar from "./PublicNavbar";

const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <PublicNavbar />

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-display text-lg font-bold text-accent mb-3">
            Mumba Festival
          </h3>
          <p className="text-sm opacity-80">
            Mumba Festival — Celebrating cinema from around the world.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">
            Platform
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link to="/browse" className="hover:text-accent transition">
                Browse Festivals
              </Link>
            </li>
            <li>
              <Link to="/how-it-works" className="hover:text-accent transition">
                How It Works
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-accent transition">
                Pricing
              </Link>
            </li>
            <li>
              <Link
                to="/gold-membership"
                className="hover:text-accent transition"
              >
                Gold Membership
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">
            Support
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link to="/help-center" className="hover:text-accent transition">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-accent transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-accent transition">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">
            Legal
          </h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link to="/terms" className="hover:text-accent transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-accent transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="hover:text-accent transition">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 py-4">
        <p className="text-center text-sm opacity-60">
          © 2026 Mumba Festival. Academic Case Study Prototype.
        </p>
      </div>
    </footer>
  </div>
);

export default PublicLayout;
