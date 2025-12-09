import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Star, 
  MapPin, 
  Heart, 
  Share2, 
  Wifi, 
  Car, 
  Utensils, 
  Waves, 
  Dumbbell,
  Snowflake,
  Check,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import resortPool from "@/assets/resort-pool.jpg";
import uniqueStay from "@/assets/unique-stay.jpg";
import heroImage from "@/assets/hero-beach.jpg";

const propertyData = {
  id: "1",
  name: "The Grand Ocean Resort",
  location: "Maldives, South Asia",
  description: "Experience unparalleled luxury at The Grand Ocean Resort, where crystal-clear waters meet pristine white sand beaches. Our overwater villas offer breathtaking views of the Indian Ocean, while our world-class amenities ensure a stay that exceeds all expectations. From gourmet dining to rejuvenating spa treatments, every moment is crafted to perfection.",
  price: 450,
  originalPrice: 529,
  rating: 4.9,
  reviews: 328,
  images: [heroImage, hotelRoom, resortPool, uniqueStay],
  amenities: [
    { icon: Wifi, name: "Free WiFi" },
    { icon: Car, name: "Free Parking" },
    { icon: Utensils, name: "Restaurant" },
    { icon: Waves, name: "Pool" },
    { icon: Dumbbell, name: "Fitness Center" },
    { icon: Snowflake, name: "Air Conditioning" },
  ],
  highlights: [
    "Private overwater villa with direct ocean access",
    "Personal butler service 24/7",
    "Complimentary sunset cruise",
    "Infinity pool overlooking the lagoon",
    "Award-winning spa and wellness center",
  ],
};

const reviews = [
  {
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    date: "November 2024",
    text: "Absolutely stunning resort! The overwater villa was a dream come true. Staff was incredibly attentive and the food was amazing.",
  },
  {
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    date: "October 2024",
    text: "Perfect honeymoon destination. The private butler made everything seamless. Can't wait to return!",
  },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % propertyData.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + propertyData.images.length) % propertyData.images.length);
  };

  const nights = checkIn && checkOut 
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Image Gallery */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <div className="aspect-[16/9] md:aspect-[21/9]">
            <img
              src={propertyData.images[currentImage]}
              alt={propertyData.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {propertyData.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImage === index ? "bg-primary-foreground w-6" : "bg-primary-foreground/50"
                }`}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button variant="ghost" size="icon" className="bg-card/90 backdrop-blur-sm hover:bg-card">
              <Share2 className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="bg-card/90 backdrop-blur-sm hover:bg-card">
              <Heart className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {propertyData.name}
                  </h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{propertyData.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-sunset text-sunset" />
                      <span className="text-foreground font-medium">{propertyData.rating}</span>
                      <span>({propertyData.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {propertyData.description}
              </p>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {propertyData.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-tropical/10 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-tropical" />
                    </div>
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                Amenities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {propertyData.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary"
                  >
                    <amenity.icon className="w-5 h-5 text-ocean" />
                    <span className="text-foreground">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Guest Reviews
                </h2>
                <Button variant="ghost">View All</Button>
              </div>
              
              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <Card key={index} className="border-0">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-foreground">{review.name}</h4>
                              <p className="text-sm text-muted-foreground">{review.date}</p>
                            </div>
                            <div className="flex gap-1">
                              {Array.from({ length: review.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-sunset text-sunset" />
                              ))}
                            </div>
                          </div>
                          <p className="text-foreground">{review.text}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-0 shadow-travel-lg">
              <CardContent className="p-6">
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-muted-foreground line-through">${propertyData.originalPrice}</span>
                  <span className="text-3xl font-bold text-foreground">${propertyData.price}</span>
                  <span className="text-muted-foreground">/night</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Check-in</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Check-out</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="date"
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="number"
                        min={1}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                {nights > 0 && (
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between text-foreground">
                      <span>${propertyData.price} x {nights} nights</span>
                      <span>${propertyData.price * nights}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Service fee</span>
                      <span>$50</span>
                    </div>
                    <div className="flex justify-between text-foreground font-semibold text-lg pt-3">
                      <span>Total</span>
                      <span>${propertyData.price * nights + 50}</span>
                    </div>
                  </div>
                )}

                <Link to={`/checkout/${id}`}>
                  <Button variant="hero" size="xl" className="w-full">
                    Reserve Now
                  </Button>
                </Link>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  You won't be charged yet
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
