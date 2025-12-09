import { Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Calendar, MapPin, Users, Download, Mail } from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";

export default function BookingConfirmation() {
  const booking = {
    confirmationNumber: "WL-2024-789456",
    property: "The Grand Ocean Resort",
    location: "Maldives",
    image: hotelRoom,
    checkIn: "December 15, 2024",
    checkOut: "December 20, 2024",
    guests: 2,
    total: 2300,
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-tropical/10 flex items-center justify-center animate-fade-up">
            <CheckCircle2 className="w-10 h-10 text-tropical" />
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground text-lg mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Your adventure awaits. We've sent a confirmation email with all the details.
          </p>

          {/* Confirmation Card */}
          <Card className="border-0 shadow-travel-lg mb-8 text-left animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmation Number</p>
                  <p className="text-xl font-mono font-bold text-ocean">{booking.confirmationNumber}</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>

              <div className="flex gap-4 mb-6">
                <img
                  src={booking.image}
                  alt={booking.property}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {booking.property}
                  </h3>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {booking.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-secondary mb-6">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    Check-in
                  </div>
                  <p className="font-medium text-foreground">{booking.checkIn}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    Check-out
                  </div>
                  <p className="font-medium text-foreground">{booking.checkOut}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                    <Users className="w-4 h-4" />
                    Guests
                  </div>
                  <p className="font-medium text-foreground">{booking.guests} adults</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-ocean/10">
                <span className="font-semibold text-foreground">Total Paid</span>
                <span className="text-2xl font-bold text-ocean">${booking.total}</span>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/account/bookings">
              <Button variant="ocean" size="lg">
                View My Bookings
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg">
                Continue Exploring
              </Button>
            </Link>
          </div>

          {/* Help */}
          <div className="mt-12 p-6 rounded-xl bg-secondary animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Mail className="w-5 h-5 text-ocean" />
              <h3 className="font-semibold text-foreground">Need Help?</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Our support team is available 24/7 to assist you
            </p>
            <Link to="/support">
              <Button variant="ghost">Contact Support</Button>
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
