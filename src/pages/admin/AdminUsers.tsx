import { useState } from "react";
import { Search, MoreHorizontal, Eye, Edit, Ban, Shield, UserCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminLayout } from "@/components/admin/AdminLayout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const usersData = [
  {
    id: "USR-001",
    name: "Sarah Johnson",
    email: "sarah@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    role: "user",
    bookings: 5,
    totalSpent: "$8,500",
    joinDate: "Jan 2024",
    status: "active",
  },
  {
    id: "USR-002",
    name: "Michael Chen",
    email: "michael@email.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    role: "user",
    bookings: 3,
    totalSpent: "$4,200",
    joinDate: "Mar 2024",
    status: "active",
  },
  {
    id: "USR-003",
    name: "Emma Williams",
    email: "emma@email.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    role: "vip",
    bookings: 12,
    totalSpent: "$24,800",
    joinDate: "Nov 2023",
    status: "active",
  },
  {
    id: "USR-004",
    name: "James Wilson",
    email: "james@email.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    role: "user",
    bookings: 1,
    totalSpent: "$1,200",
    joinDate: "Oct 2024",
    status: "suspended",
  },
  {
    id: "ADM-001",
    name: "Admin User",
    email: "admin@tixr.com",
    avatar: "",
    role: "admin",
    bookings: 0,
    totalSpent: "$0",
    joinDate: "Jan 2023",
    status: "active",
  },
];

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = usersData.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground">Manage users, roles, and permissions</p>
          </div>
          <Button variant="ocean">Export Users</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Users", value: "8,456", color: "ocean" },
            { label: "Active Users", value: "7,892", color: "tropical" },
            { label: "VIP Members", value: "234", color: "sunset" },
            { label: "Suspended", value: "45", color: "destructive" },
          ].map((stat) => (
            <Card key={stat.label} className="border-0 shadow-travel-sm">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-travel-sm">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                {["all", "user", "vip", "admin"].map((role) => (
                  <Button
                    key={role}
                    variant={roleFilter === role ? "ocean" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter(role)}
                    className="capitalize"
                  >
                    {role}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="border-0 shadow-travel-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">User</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Role</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Bookings</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Total Spent</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Joined</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="py-4 px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-medium">
                              {user.name[0]}
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-foreground">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            user.role === "admin"
                              ? "bg-ocean/10 text-ocean"
                              : user.role === "vip"
                              ? "bg-sunset/10 text-sunset"
                              : "bg-secondary text-foreground"
                          }`}
                        >
                          {user.role === "admin" && <Shield className="w-3 h-3" />}
                          {user.role === "vip" && <UserCheck className="w-3 h-3" />}
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-foreground">{user.bookings}</td>
                      <td className="py-4 px-4 font-semibold text-foreground">{user.totalSpent}</td>
                      <td className="py-4 px-4 text-muted-foreground">{user.joinDate}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                            user.status === "active"
                              ? "bg-tropical/10 text-tropical"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2">
                              <Eye className="w-4 h-4" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Edit className="w-4 h-4" />
                              Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-destructive">
                              <Ban className="w-4 h-4" />
                              Suspend User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
