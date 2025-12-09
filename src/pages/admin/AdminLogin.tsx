import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, Mail, Lock, Eye, EyeOff, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      showToast("Please fill in all fields", "error");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, type: "admin" }),
      });

      const result = await res.json();

      if (result.success) {
        login({
          id: result.userId,
          username: result.username,
          email: result.email,
          role: "admin",
        });
        showToast(`Welcome ${result.username}!`, "success");
        setTimeout(() => navigate("/admin/dashboard"), 500);
      } else {
        showToast(result.message || "Invalid credentials", "error");
      }
    } catch (err) {
      showToast("Server error. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sidebar flex items-center justify-center p-4">
      <p className="absolute flex top-5 right-10 text-center text-sm text-sidebar-foreground/60 mt-6 bg-gray-500 text-white hover:bg-gray-600 px-4 py-2 rounded-md backdrop-blur-sm">
        <Link to="/" className="hover:text-sidebar-foreground transition-colors">
          ← Back to main site
        </Link>
      </p>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center">
            <Plane className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-display text-2xl font-bold text-sidebar-foreground">
            TIXR
          </span>
        </div>

        <Card className="border-sidebar-border bg-sidebar-accent">
          <CardHeader className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-ocean/10 flex items-center justify-center mb-2">
              <Shield className="w-8 h-8 text-ocean" />
            </div>
            <CardTitle className="font-display text-2xl text-sidebar-foreground">
              Admin Portal
            </CardTitle>
            <CardDescription className="text-sidebar-foreground/60">
              Enter your credentials to access the admin dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sidebar-foreground/50" />
                <Input
                  type="email"
                  placeholder="Admin email"
                  className="pl-12 bg-sidebar border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/40"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sidebar-foreground/50" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="pl-12 pr-12 bg-sidebar border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/40"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sidebar-foreground/50 hover:text-sidebar-foreground"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full mt-2"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In to Dashboard"}
              </Button>
            </form>


          </CardContent>
        </Card>

        <p className="text-center text-xs text-sidebar-foreground/40 mt-8">
          © 2025 TIXR Admin Panel. All rights reserved.
        </p>
      </div>
    </div>
  );
}
