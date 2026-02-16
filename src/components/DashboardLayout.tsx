import { NavLink as RouterNavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  FolderOpen,
  Send,
  Search,
  User,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useState } from "react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpeg";
import { useClerk } from "@clerk/clerk-react";

const sidebarItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "My Projects", url: "/dashboard/projects", icon: FolderOpen },
  { title: "Submissions", url: "/dashboard/submissions", icon: Send },
  { title: "Browse Festivals", url: "/dashboard/browse", icon: Search },
  { title: "Profile", url: "/dashboard/profile", icon: User },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const { signOut } = useClerk();

  const handleLogout = async () => {
    setLogoutOpen(false);
    await signOut({ redirectUrl: "/home" }); // ✅ Proper Clerk logout
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300",
          collapsed ? "w-16" : "w-60",
        )}
      >
        <div className="flex items-center gap-2 p-4 border-b border-sidebar-border">
          <img
            src={logo}
            alt="Mumba Festival Logo"
            className="h-7 w-7 rounded object-cover shrink-0"
          />
          {!collapsed && (
            <span className="font-display font-bold text-sidebar-primary">
              Mumba Festival
            </span>
          )}
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2">
          {sidebarItems.map((item) => (
            <RouterNavLink
              key={item.url}
              to={item.url}
              end={item.url === "/dashboard"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{item.title}</span>}
            </RouterNavLink>
          ))}
        </nav>

        <div className="p-2 border-t border-sidebar-border space-y-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm w-full text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
          >
            <Menu className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Collapse</span>}
          </button>

          <button
            onClick={() => setLogoutOpen(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm w-full text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Logout</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            Are you sure you want to log out?
          </p>

          <DialogFooter>
            <Button variant="outline" onClick={() => setLogoutOpen(false)}>
              No
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              Yes, Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="md:hidden flex items-center justify-between p-4 border-b bg-sidebar text-sidebar-foreground">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Mumba Festival Logo"
              className="h-6 w-6 rounded object-cover"
            />
            <span className="font-display font-bold text-sidebar-primary text-sm">
              Mumba Festival
            </span>
          </div>
          <MobileNav setLogoutOpen={setLogoutOpen} />
        </header>

        <main className="flex-1 bg-muted/30">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const MobileNav = ({
  setLogoutOpen,
}: {
  setLogoutOpen: (val: boolean) => void;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="absolute right-0 top-8 w-56 bg-sidebar border border-sidebar-border rounded-lg shadow-lg py-2 z-50">
          {sidebarItems.map((item) => (
            <RouterNavLink
              key={item.url}
              to={item.url}
              end={item.url === "/dashboard"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-2.5 text-sm",
                  isActive
                    ? "text-sidebar-primary bg-sidebar-accent"
                    : "text-sidebar-foreground/70",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              <span>{item.title}</span>
            </RouterNavLink>
          ))}

          <button
            onClick={() => {
              setOpen(false);
              setLogoutOpen(true);
            }}
            className="flex items-center gap-3 px-4 py-2.5 text-sm w-full text-sidebar-foreground/70 border-t border-sidebar-border mt-1 pt-3"
          >
            <LogOut className="h-4 w-4" />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
