import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";

type UserRole = "customer" | "admin";

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  onClose?: () => void;
}

export function RegisterForm({ onSwitchToLogin, onClose }: RegisterFormProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userRole, setUserRole] = useState<UserRole>("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }

    setIsLoading(true);

    try {
      const endpoint =
        userRole === "admin"
          ? "http://localhost:8000/api/register.php?type=admin"
          : "http://localhost:8000/api/register.php";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username,
          email,
          password,
          userRole,
        }),
      });

      const result = await res.json();
      if (result.success) {
        showToast("Registration successful!", "success");
        // Log in the user automatically
        login({
          id: result.userId,
          username: result.username,
          email: result.email,
          role: userRole,
        });
        // Navigate to appropriate page based on role
        const destination = userRole === "admin" ? "/admin/dashboard" : "/";
        onClose?.();
        // Navigate after modal closes to allow navbar to update
        setTimeout(() => navigate(destination), 100);
      } else {
        showToast(result.message || "Registration failed. Please try again.", "error");
      }
    } catch {
      showToast("Server error. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Username Field */}
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          type="text"
          placeholder="Username"
          className="pl-12"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          disabled={isLoading}
          data-testid="register-username"
        />
      </div>

      {/* Email Field */}
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          type="email"
          placeholder="Email address"
          className="pl-12"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
          data-testid="register-email"
        />
      </div>

      {/* Password Field */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="pl-12 pr-12"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
          data-testid="register-password"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          tabIndex={-1}
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Confirm Password Field */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm password"
          className="pl-12 pr-12"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          disabled={isLoading}
          data-testid="register-confirm-password"
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          tabIndex={-1}
        >
          {showConfirmPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Role Dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
          disabled={isLoading}
          className="w-full px-4 py-2 text-left border border-input rounded-md bg-background hover:bg-accent transition-colors flex items-center justify-between"
          data-testid="register-role-dropdown"
        >
          <span className="text-foreground">
            I am a{" "}
            <span className="font-medium">
              {userRole === "customer" ? "Customer" : "Admin"}
            </span>
          </span>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </button>

        {isRoleDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 border border-input rounded-md bg-background shadow-lg z-10">
            <button
              type="button"
              onClick={() => {
                setUserRole("customer");
                setIsRoleDropdownOpen(false);
              }}
              className="w-full px-4 py-2 text-left hover:bg-accent transition-colors text-foreground"
              data-testid="role-customer"
            >
              Customer
            </button>
            <div className="border-t border-border" />
            <button
              type="button"
              onClick={() => {
                setUserRole("admin");
                setIsRoleDropdownOpen(false);
              }}
              className="w-full px-4 py-2 text-left hover:bg-accent transition-colors text-foreground"
              data-testid="role-admin"
            >
              Admin
            </button>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <Button
        variant="hero"
        size="lg"
        className="w-full"
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? "Creating account..." : "Create Account"}
      </Button>

      {/* Social Signup */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-card text-muted-foreground">
            or continue with
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" size="lg" disabled={isLoading}>
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google
        </Button>
        <Button variant="outline" size="lg" disabled={isLoading}>
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </Button>
      </div>

      {/* Login Link */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-ocean hover:text-ocean-dark font-medium transition-colors"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
