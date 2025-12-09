import { useState } from "react";
import { MessageSquare, HelpCircle, RefreshCw, Star, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const supportTickets = [
  {
    id: "TKT-001",
    subject: "Booking cancellation request",
    user: "Sarah Johnson",
    email: "sarah@email.com",
    category: "refund",
    priority: "high",
    status: "open",
    created: "2 hours ago",
  },
  {
    id: "TKT-002",
    subject: "Unable to complete payment",
    user: "Michael Chen",
    email: "michael@email.com",
    category: "payment",
    priority: "high",
    status: "in-progress",
    created: "5 hours ago",
  },
  {
    id: "TKT-003",
    subject: "Question about amenities",
    user: "Emma Williams",
    email: "emma@email.com",
    category: "general",
    priority: "low",
    status: "open",
    created: "1 day ago",
  },
];

const faqs = [
  { id: 1, question: "How do I cancel my booking?", views: 1245, status: "published" },
  { id: 2, question: "What is the refund policy?", views: 987, status: "published" },
  { id: 3, question: "How do I change my booking dates?", views: 756, status: "published" },
  { id: 4, question: "Is my payment secure?", views: 654, status: "draft" },
];

const reviews = [
  {
    id: 1,
    user: "Sarah Johnson",
    property: "Grand Ocean Resort",
    rating: 5,
    comment: "Absolutely amazing experience!",
    date: "Nov 15, 2024",
    status: "approved",
  },
  {
    id: 2,
    user: "Michael Chen",
    property: "Paradise Beach Villas",
    rating: 4,
    comment: "Great location, minor issues with room service.",
    date: "Nov 12, 2024",
    status: "pending",
  },
  {
    id: 3,
    user: "James Wilson",
    property: "Jungle Canopy Treehouse",
    rating: 2,
    comment: "Not as advertised. Very disappointed.",
    date: "Nov 10, 2024",
    status: "flagged",
  },
];

export default function AdminSupport() {
  const [activeTab, setActiveTab] = useState("tickets");

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Support Management</h1>
          <p className="text-muted-foreground">Handle customer inquiries, FAQs, and reviews</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Open Tickets", value: "23", icon: AlertCircle, color: "sunset" },
            { label: "Avg. Response", value: "2.4h", icon: Clock, color: "ocean" },
            { label: "Resolved Today", value: "15", icon: CheckCircle, color: "tropical" },
            { label: "Pending Reviews", value: "8", icon: Star, color: "muted" },
          ].map((stat, index) => (
            <Card key={index} className="border-0 shadow-travel-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-ocean/10 flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-ocean" />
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

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-secondary">
            <TabsTrigger value="tickets" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Tickets
            </TabsTrigger>
            <TabsTrigger value="faqs" className="gap-2">
              <HelpCircle className="w-4 h-4" />
              FAQs
            </TabsTrigger>
            <TabsTrigger value="refunds" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refunds
            </TabsTrigger>
            <TabsTrigger value="reviews" className="gap-2">
              <Star className="w-4 h-4" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Tickets Tab */}
          <TabsContent value="tickets" className="mt-6">
            <Card className="border-0 shadow-travel-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Support Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {supportTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            ticket.priority === "high" ? "bg-destructive" : "bg-ocean"
                          }`}
                        />
                        <div>
                          <p className="font-medium text-foreground">{ticket.subject}</p>
                          <p className="text-sm text-muted-foreground">
                            {ticket.user} · {ticket.created}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            ticket.status === "open"
                              ? "bg-sunset/10 text-sunset"
                              : "bg-ocean/10 text-ocean"
                          }`}
                        >
                          {ticket.status}
                        </span>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQs Tab */}
          <TabsContent value="faqs" className="mt-6">
            <Card className="border-0 shadow-travel-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-display text-xl">FAQ Management</CardTitle>
                <Button variant="ocean" size="sm">Add FAQ</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <div
                      key={faq.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-secondary/50"
                    >
                      <div>
                        <p className="font-medium text-foreground">{faq.question}</p>
                        <p className="text-sm text-muted-foreground">{faq.views} views</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            faq.status === "published"
                              ? "bg-tropical/10 text-tropical"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {faq.status}
                        </span>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Refunds Tab */}
          <TabsContent value="refunds" className="mt-6">
            <Card className="border-0 shadow-travel-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Refund Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <RefreshCw className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No pending refund requests</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="mt-6">
            <Card className="border-0 shadow-travel-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Review Moderation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-4 rounded-xl bg-secondary/50"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium text-foreground">{review.user}</p>
                          <p className="text-sm text-muted-foreground">{review.property}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? "fill-sunset text-sunset"
                                    : "text-muted"
                                }`}
                              />
                            ))}
                          </div>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              review.status === "approved"
                                ? "bg-tropical/10 text-tropical"
                                : review.status === "pending"
                                ? "bg-sunset/10 text-sunset"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {review.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-foreground mb-3">"{review.comment}"</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Approve</Button>
                          <Button variant="ghost" size="sm" className="text-destructive">Reject</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
