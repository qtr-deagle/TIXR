import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  CalendarCheck, 
  Star,
  ArrowUpRight,
  MoreHorizontal,
  LogOut
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const stats = [
  {
    title: "Total Revenue",
    value: "$124,500",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Total Bookings",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: CalendarCheck,
  },
  {
    title: "Active Users",
    value: "8,456",
    change: "+15.3%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Avg. Rating",
    value: "4.8",
    change: "-0.1",
    trend: "down",
    icon: Star,
  },
];

const recentBookings = [
  {
    id: "WL-001",
    guest: "Sarah Johnson",
    property: "Grand Ocean Resort",
    checkIn: "Dec 15, 2024",
    amount: "$2,300",
    status: "confirmed",
  },
  {
    id: "WL-002",
    guest: "Michael Chen",
    property: "Paradise Beach Villas",
    checkIn: "Dec 18, 2024",
    amount: "$1,600",
    status: "pending",
  },
  {
    id: "WL-003",
    guest: "Emma Williams",
    property: "Jungle Canopy Treehouse",
    checkIn: "Dec 20, 2024",
    amount: "$1,400",
    status: "confirmed",
  },
  {
    id: "WL-004",
    guest: "James Wilson",
    property: "Azure Sky Suites",
    checkIn: "Dec 22, 2024",
    amount: "$2,600",
    status: "cancelled",
  },
];

const topProperties = [
  { name: "Grand Ocean Resort", bookings: 156, revenue: "$70,200" },
  { name: "Paradise Beach Villas", bookings: 124, revenue: "$39,680" },
  { name: "Azure Sky Suites", bookings: 98, revenue: "$50,960" },
  { name: "Jungle Canopy Treehouse", bookings: 87, revenue: "$24,360" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/admin");
    }
  }, [isLoggedIn, navigate]);

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/logout.php", {
        method: "POST",
      });
      if (res.ok) {
        logout();
        showToast("Logged out successfully", "success");
        navigate("/admin");
      }
    } catch {
      showToast("Logout failed", "error");
    }
  };

  if (!isLoggedIn || !user) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header with User Info */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome, <strong>{user.username}</strong>! Here's what's happening today.</p>
          </div>
          
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-travel-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-ocean" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${
                      stat.trend === "up" ? "text-tropical" : "text-destructive"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings */}
          <Card className="lg:col-span-2 border-0 shadow-travel-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display text-xl">Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">ID</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Guest</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Property</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Check-in</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Amount</th>
                      <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="py-3 px-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-border last:border-0">
                        <td className="py-4 px-2 text-sm font-mono text-foreground">{booking.id}</td>
                        <td className="py-4 px-2 text-sm text-foreground">{booking.guest}</td>
                        <td className="py-4 px-2 text-sm text-foreground">{booking.property}</td>
                        <td className="py-4 px-2 text-sm text-muted-foreground">{booking.checkIn}</td>
                        <td className="py-4 px-2 text-sm font-medium text-foreground">{booking.amount}</td>
                        <td className="py-4 px-2">
                          <span
                            className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                              booking.status === "confirmed"
                                ? "bg-tropical/10 text-tropical"
                                : booking.status === "pending"
                                ? "bg-sunset/10 text-sunset"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-4 px-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Top Properties */}
          <Card className="border-0 shadow-travel-sm">
            <CardHeader>
              <CardTitle className="font-display text-xl">Top Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProperties.map((property, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{property.name}</p>
                      <p className="text-sm text-muted-foreground">{property.bookings} bookings</p>
                    </div>
                    <p className="font-semibold text-ocean">{property.revenue}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
