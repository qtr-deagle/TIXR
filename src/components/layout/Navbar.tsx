import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, User, Bell, Plane, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Hotels", path: "/search?type=hotels" },
  { name: "Resorts", path: "/search?type=resorts" },
  { name: "Unique Stays", path: "/search?type=unique" },
  { name: "Deals", path: "/promotions" },
];

interface NavbarProps {
  onSignInClick: () => void;
}

export function Navbar({ onSignInClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isLoggedIn, user, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/logout.php", {
        method: "POST",
      });
      if (res.ok) {
        logout();
        showToast("Logged out successfully", "success");
      }
    } catch {
      showToast("Logout failed", "error");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              TIXR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "font-body text-sm font-medium transition-colors hover:text-primary",
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            {isLoggedIn && user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-accent/50">
                  <User className="w-4 h-4" />
                  <span className="font-body text-sm">{user.username}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  className="gap-2"
                  onClick={onSignInClick}
                >
                  <User className="w-4 h-4" />
                  Sign In
                </Button>
                <Link to="/admin">
                  <Button variant="ocean">Admin</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-background border-b border-border animate-fade-in">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-2 font-body text-base text-foreground hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border space-y-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  onSignInClick();
                  setIsOpen(false);
                }}
              >
                Sign In
              </Button>
              <Link to="/admin" onClick={() => setIsOpen(false)}>
                <Button variant="ocean" className="w-full">Admin Panel</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
