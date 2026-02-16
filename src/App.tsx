import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

import PublicLayout from "./components/PublicLayout";
import DashboardLayout from "./components/DashboardLayout";

import HomePage from "./pages/HomePage";
import BrowseFestivals from "./pages/BrowseFestivals";
import FestivalDetail from "./pages/FestivalDetail";
import HowItWorks from "./pages/HowItWorks";

import Dashboard from "./pages/Dashboard";
import MyProjects from "./pages/MyProjects";
import CreateProject from "./pages/CreateProject";
import Submissions from "./pages/Submissions";
import ProfilePage from "./pages/ProfilePage";
import AccountSettings from "./pages/AccountSettings";
import NotFound from "./pages/NotFound";
import GoldMembership from "./pages/GoldMembership";
import Pricing from "./pages/Pricing";
import HelpCenter from "./pages/HelpCenter";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Cookies from "./pages/Cookies";
import Onboarding from "./pages/Onboarding";
import RoleCheck from "./components/RoleCheck";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RoleCheck />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowseFestivals />} />
          <Route path="/browse/:id" element={<FestivalDetail />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/gold-membership" element={<GoldMembership />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Route>

        {/* PROTECTED DASHBOARD ROUTES */}
        <Route
          element={
            <>
              <SignedIn>
                <DashboardLayout />
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/projects" element={<MyProjects />} />
          <Route
            path="/dashboard/projects/create"
            element={<CreateProject />}
          />
          <Route path="/dashboard/submissions" element={<Submissions />} />
          <Route path="/dashboard/profile" element={<ProfilePage />} />
          <Route path="/dashboard/settings" element={<AccountSettings />} />
          <Route path="/dashboard/browse" element={<BrowseFestivals />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
