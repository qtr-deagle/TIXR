import { useState } from "react";
import { Search, Filter, MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminLayout } from "@/components/admin/AdminLayout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const bookingsData = [
  {
    id: "WL-2024-001",
    guest: "Sarah Johnson",
    email: "sarah@email.com",
    property: "Grand Ocean Resort",
    checkIn: "Dec 15, 2024",
    checkOut: "Dec 20, 2024",
    guests: 2,
    amount: "$2,300",
    status: "confirmed",
  },
  {
    id: "WL-2024-002",
    guest: "Michael Chen",
    email: "michael@email.com",
    property: "Paradise Beach Villas",
    checkIn: "Dec 18, 2024",
    checkOut: "Dec 25, 2024",
    guests: 4,
    amount: "$2,240",
    status: "pending",
  },
  {
    id: "WL-2024-003",
    guest: "Emma Williams",
    email: "emma@email.com",
    property: "Jungle Canopy Treehouse",
    checkIn: "Dec 20, 2024",
    checkOut: "Dec 23, 2024",
    guests: 2,
    amount: "$840",
    status: "confirmed",
  },
  {
    id: "WL-2024-004",
    guest: "James Wilson",
    email: "james@email.com",
    property: "Azure Sky Suites",
    checkIn: "Dec 22, 2024",
    checkOut: "Dec 27, 2024",
    guests: 2,
    amount: "$2,600",
    status: "cancelled",
  },
  {
    id: "WL-2024-005",
    guest: "Lisa Anderson",
    email: "lisa@email.com",
    property: "Tropical Haven Resort",
    checkIn: "Dec 25, 2024",
    checkOut: "Dec 30, 2024",
    guests: 3,
    amount: "$1,900",
    status: "confirmed",
  },
];

export default function AdminBookings() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredBookings = bookingsData.filter((booking) => {
    const matchesSearch =
      booking.guest.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Booking Management</h1>
            <p className="text-muted-foreground">View and manage all bookings</p>
          </div>
          <Button variant="ocean">Export Report</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Bookings", value: "1,234", color: "ocean" },
            { label: "Confirmed", value: "892", color: "tropical" },
            { label: "Pending", value: "156", color: "sunset" },
            { label: "Cancelled", value: "186", color: "destructive" },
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
                  placeholder="Search by guest, ID, or property..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                {["all", "confirmed", "pending", "cancelled"].map((status) => (
                  <Button
                    key={status}
                    variant={statusFilter === status ? "ocean" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter(status)}
                    className="capitalize"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Table */}
        <Card className="border-0 shadow-travel-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Booking ID</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Guest</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Property</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Dates</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="py-4 px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm font-medium text-foreground">{booking.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-foreground">{booking.guest}</p>
                          <p className="text-sm text-muted-foreground">{booking.email}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-foreground">{booking.property}</td>
                      <td className="py-4 px-4">
                        <div className="text-sm">
                          <p className="text-foreground">{booking.checkIn}</p>
                          <p className="text-muted-foreground">to {booking.checkOut}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-semibold text-foreground">{booking.amount}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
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
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Edit className="w-4 h-4" />
                              Modify Booking
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-destructive">
                              <Trash2 className="w-4 h-4" />
                              Cancel Booking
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
