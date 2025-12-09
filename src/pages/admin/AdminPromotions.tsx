import { useState } from "react";
import { Plus, Edit, Trash2, MoreHorizontal, Tag, Percent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdminLayout } from "@/components/admin/AdminLayout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import resortPool from "@/assets/resort-pool.jpg";
import hotelRoom from "@/assets/hotel-room.jpg";
import uniqueStay from "@/assets/unique-stay.jpg";

const promotionsData = [
  {
    id: "PROMO-001",
    title: "Early Bird Summer Special",
    code: "SUMMER30",
    discount: 30,
    validFrom: "Jan 1, 2025",
    validUntil: "Mar 31, 2025",
    usageCount: 156,
    maxUsage: 500,
    status: "active",
    image: resortPool,
  },
  {
    id: "PROMO-002",
    title: "Weekend Escape Deal",
    code: "WEEKEND25",
    discount: 25,
    validFrom: "Nov 1, 2024",
    validUntil: "Dec 31, 2024",
    usageCount: 342,
    maxUsage: 1000,
    status: "active",
    image: hotelRoom,
  },
  {
    id: "PROMO-003",
    title: "Adventure Seeker Discount",
    code: "ADVENTURE20",
    discount: 20,
    validFrom: "Oct 1, 2024",
    validUntil: "Oct 31, 2024",
    usageCount: 200,
    maxUsage: 200,
    status: "expired",
    image: uniqueStay,
  },
];

export default function AdminPromotions() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredPromotions = promotionsData.filter((promo) =>
    statusFilter === "all" ? true : promo.status === statusFilter
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Promotion Management</h1>
            <p className="text-muted-foreground">Create and manage promotional campaigns</p>
          </div>
          <Button variant="ocean" className="gap-2">
            <Plus className="w-4 h-4" />
            Create Promotion
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Promos", value: "12", icon: Tag, color: "tropical" },
            { label: "Total Redemptions", value: "2,456", icon: Percent, color: "ocean" },
            { label: "Revenue Impact", value: "$45,200", icon: Tag, color: "sunset" },
            { label: "Avg. Discount", value: "22%", icon: Percent, color: "muted" },
          ].map((stat, index) => (
            <Card key={index} className="border-0 shadow-travel-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {["all", "active", "expired"].map((status) => (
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

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPromotions.map((promo) => (
            <Card key={promo.id} className="border-0 shadow-travel-sm overflow-hidden">
              <div className="relative h-40">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sunset text-primary-foreground text-sm font-bold">
                    <Percent className="w-4 h-4" />
                    {promo.discount}% OFF
                  </span>
                </div>
                <span
                  className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${
                    promo.status === "active"
                      ? "bg-tropical text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {promo.status}
                </span>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {promo.title}
                  </h3>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2">
                        <Edit className="w-4 h-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive">
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Code</span>
                    <span className="font-mono font-semibold text-ocean">{promo.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Valid Until</span>
                    <span className="text-foreground">{promo.validUntil}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Usage</span>
                    <span className="text-foreground">
                      {promo.usageCount} / {promo.maxUsage}
                    </span>
                  </div>
                </div>

                {/* Usage Progress */}
                <div className="mt-4">
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-gradient-hero rounded-full transition-all"
                      style={{ width: `${(promo.usageCount / promo.maxUsage) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
