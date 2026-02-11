import { Outlet } from "react-router-dom";
import PublicNavbar from "./PublicNavbar";

const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <PublicNavbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display text-lg font-bold text-accent mb-3">MIFF</h3>
          <p className="text-sm opacity-80">Mumbai International Film Festival — Celebrating cinema from around the world.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">Platform</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Browse Festivals</li>
            <li>How It Works</li>
            <li>Pricing</li>
            <li>Gold Membership</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">Support</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Help Center</li>
            <li>Contact Us</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-accent">Legal</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-4">
        <p className="text-center text-sm opacity-60">© 2026 MIFF. Academic Case Study Prototype.</p>
      </div>
    </footer>
  </div>
);

export default PublicLayout;
