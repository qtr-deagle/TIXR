import { useState } from "react";
import { Link } from "react-router-dom";
import { Plane } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import heroImage from "@/assets/hero-beach.jpg";
import { useAuth } from "@/context/AuthContext";

export default function Auth() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              TIXR
            </span>
          </Link>

          <Card className="border-0 shadow-travel-lg">
            <CardHeader className="space-y-1">
              <CardTitle className="font-display text-2xl">
                {activeTab === "login" ? "Welcome back" : "Create an account"}
              </CardTitle>
              <CardDescription>
                {activeTab === "login"
                  ? "Enter your credentials to access your account"
                  : "Fill in your details to get started"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "register")}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="mt-0">
                  <LoginForm onSwitchToRegister={() => setActiveTab("register")} />
                </TabsContent>

                <TabsContent value="register" className="mt-0">
                  <RegisterForm onSwitchToLogin={() => setActiveTab("login")} />
                </TabsContent>
              </Tabs>

              <p className="text-center text-xs text-muted-foreground mt-6">
                By continuing, you agree to our{" "}
                <Link to="/terms" className="text-ocean hover:underline">
                  Terms of Service
                </Link>
                {" "}and{" "}
                <Link to="/privacy" className="text-ocean hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src={heroImage}
          alt="Travel destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-ocean opacity-80" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-primary-foreground max-w-lg">
            <h2 className="font-display text-4xl font-bold mb-4">
              Your Dream Vacation Starts Here
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Join millions of travelers who've discovered their perfect getaway with TIXR. Exclusive deals await!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
