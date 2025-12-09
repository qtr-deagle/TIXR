import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  CreditCard, 
  Calendar, 
  Users, 
  Shield, 
  Check,
  ChevronRight,
  MapPin,
  Star
} from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";

export default function Checkout() {
  const { id } = useParams();
  const [step, setStep] = useState(1);

  const bookingDetails = {
    property: "The Grand Ocean Resort",
    location: "Maldives",
    image: hotelRoom,
    checkIn: "Dec 15, 2024",
    checkOut: "Dec 20, 2024",
    nights: 5,
    guests: 2,
    pricePerNight: 450,
    serviceFee: 50,
    rating: 4.9,
  };

  const total = bookingDetails.pricePerNight * bookingDetails.nights + bookingDetails.serviceFee;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[
            { num: 1, label: "Details" },
            { num: 2, label: "Payment" },
            { num: 3, label: "Confirm" },
          ].map((s, index) => (
            <div key={s.num} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-colors ${
                  step >= s.num
                    ? "bg-ocean text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {step > s.num ? <Check className="w-5 h-5" /> : s.num}
              </div>
              <span
                className={`ml-2 font-medium ${
                  step >= s.num ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
              {index < 2 && (
                <ChevronRight className="w-5 h-5 mx-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <>
                {/* Guest Information */}
                <Card className="border-0 shadow-travel-sm">
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Guest Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">First Name</label>
                        <Input placeholder="John" />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Last Name</label>
                        <Input placeholder="Doe" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Email</label>
                      <Input type="email" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Phone Number</label>
                      <Input type="tel" placeholder="+1 (555) 123-4567" />
                    </div>
                  </CardContent>
                </Card>

                {/* Special Requests */}
                <Card className="border-0 shadow-travel-sm">
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Special Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <textarea
                      className="w-full h-32 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2 resize-none"
                      placeholder="Any special requests or preferences? (Optional)"
                    />
                  </CardContent>
                </Card>

                <Button variant="hero" size="xl" className="w-full" onClick={() => setStep(2)}>
                  Continue to Payment
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                {/* Payment Method */}
                <Card className="border-0 shadow-travel-sm">
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input placeholder="1234 5678 9012 3456" className="pl-12" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Expiry Date</label>
                        <Input placeholder="MM/YY" />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">CVV</label>
                        <Input placeholder="123" type="password" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Cardholder Name</label>
                      <Input placeholder="JOHN DOE" />
                    </div>
                  </CardContent>
                </Card>

                {/* Billing Address */}
                <Card className="border-0 shadow-travel-sm">
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Billing Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Street Address</label>
                      <Input placeholder="123 Main Street" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">City</label>
                        <Input placeholder="New York" />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Zip Code</label>
                        <Input placeholder="10001" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Country</label>
                      <Input placeholder="United States" />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-4">
                  <Button variant="outline" size="xl" className="flex-1" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button variant="hero" size="xl" className="flex-1" onClick={() => setStep(3)}>
                    Review Booking
                  </Button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                {/* Confirmation */}
                <Card className="border-0 shadow-travel-sm">
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Review Your Booking</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex gap-4 p-4 rounded-xl bg-secondary">
                      <img
                        src={bookingDetails.image}
                        alt={bookingDetails.property}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {bookingDetails.property}
                        </h3>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
                          <MapPin className="w-4 h-4" />
                          {bookingDetails.location}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-sunset text-sunset" />
                          <span className="font-medium">{bookingDetails.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-secondary">
                      <div className="text-center">
                        <Calendar className="w-5 h-5 mx-auto mb-1 text-ocean" />
                        <p className="text-xs text-muted-foreground">Check-in</p>
                        <p className="font-medium text-foreground">{bookingDetails.checkIn}</p>
                      </div>
                      <div className="text-center">
                        <Calendar className="w-5 h-5 mx-auto mb-1 text-ocean" />
                        <p className="text-xs text-muted-foreground">Check-out</p>
                        <p className="font-medium text-foreground">{bookingDetails.checkOut}</p>
                      </div>
                      <div className="text-center">
                        <Users className="w-5 h-5 mx-auto mb-1 text-ocean" />
                        <p className="text-xs text-muted-foreground">Guests</p>
                        <p className="font-medium text-foreground">{bookingDetails.guests}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 rounded-xl bg-tropical/10 text-tropical">
                      <Shield className="w-5 h-5 shrink-0" />
                      <p className="text-sm">
                        Your payment is secured with 256-bit SSL encryption. Free cancellation up to 48 hours before check-in.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-4">
                  <Button variant="outline" size="xl" className="flex-1" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Link to="/booking-confirmation" className="flex-1">
                    <Button variant="hero" size="xl" className="w-full">
                      Confirm & Pay ${total}
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-0 shadow-travel-lg">
              <CardContent className="p-6">
                <div className="flex gap-4 mb-6">
                  <img
                    src={bookingDetails.image}
                    alt={bookingDetails.property}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-foreground">
                      {bookingDetails.property}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="w-3 h-3" />
                      {bookingDetails.location}
                    </div>
                    <div className="flex items-center gap-1 text-sm mt-1">
                      <Star className="w-3 h-3 fill-sunset text-sunset" />
                      <span className="font-medium">{bookingDetails.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pb-4 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Check-in</span>
                    <span className="text-foreground">{bookingDetails.checkIn}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Check-out</span>
                    <span className="text-foreground">{bookingDetails.checkOut}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Guests</span>
                    <span className="text-foreground">{bookingDetails.guests} adults</span>
                  </div>
                </div>

                <div className="space-y-3 py-4 border-b border-border">
                  <div className="flex justify-between text-foreground">
                    <span>${bookingDetails.pricePerNight} x {bookingDetails.nights} nights</span>
                    <span>${bookingDetails.pricePerNight * bookingDetails.nights}</span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span>Service fee</span>
                    <span>${bookingDetails.serviceFee}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-semibold text-foreground pt-4">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
