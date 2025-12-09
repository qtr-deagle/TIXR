import { MainLayout } from "@/components/layout/MainLayout";
import { SearchBar } from "@/components/search/SearchBar";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Award, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-beach.jpg";
import hotelRoom from "@/assets/hotel-room.jpg";
import resortPool from "@/assets/resort-pool.jpg";
import uniqueStay from "@/assets/unique-stay.jpg";

const featuredHotels = [
  {
    id: "1",
    name: "The Grand Ocean Resort",
    location: "Maldives",
    price: 450,
    rating: 4.9,
    reviews: 328,
    image: hotelRoom,
    type: "hotel" as const,
    discount: 15,
  },
  {
    id: "2",
    name: "Paradise Beach Villas",
    location: "Bali, Indonesia",
    price: 320,
    rating: 4.8,
    reviews: 256,
    image: resortPool,
    type: "resort" as const,
  },
  {
    id: "3",
    name: "Jungle Canopy Treehouse",
    location: "Costa Rica",
    price: 280,
    rating: 4.7,
    reviews: 189,
    image: uniqueStay,
    type: "unique" as const,
  },
  {
    id: "4",
    name: "Azure Sky Suites",
    location: "Santorini, Greece",
    price: 520,
    rating: 4.9,
    reviews: 412,
    image: heroImage,
    type: "hotel" as const,
    discount: 20,
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    text: "Absolutely amazing experience! The resort exceeded all our expectations. The staff was incredibly attentive and the views were breathtaking. Already planning our next trip!",
    date: "Nov 2024",
  },
  {
    name: "Michael Chen",
    location: "Singapore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    text: "Found the perfect honeymoon destination through TIXR. The booking process was seamless and the personalized recommendations were spot on. Highly recommend!",
    date: "Oct 2024",
  },
  {
    name: "Emma Williams",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 4,
    text: "Great selection of unique stays. We booked a treehouse in Costa Rica and it was the adventure of a lifetime. The platform made everything so easy!",
    date: "Sep 2024",
  },
];

const promotions = [
  {
    id: "1",
    title: "Early Bird Summer Special",
    description: "Book your summer getaway 60 days in advance and save big on selected resorts and hotels worldwide.",
    discount: 30,
    validUntil: "March 31, 2025",
    image: resortPool,
    code: "SUMMER30",
  },
  {
    id: "2",
    title: "Weekend Escape Deal",
    description: "Enjoy exclusive discounts on weekend stays at luxury hotels. Perfect for a quick rejuvenating break.",
    discount: 25,
    validUntil: "December 31, 2024",
    image: hotelRoom,
    code: "WEEKEND25",
  },
];

const features = [
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your payments are protected with industry-leading encryption",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your travel needs",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Find a lower price? We'll match it and give you 10% off",
  },
  {
    icon: Headphones,
    title: "Dedicated Concierge",
    description: "Personal travel advisors for premium bookings",
  },
];

export default function Index() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Tropical paradise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-up">
              Discover Your Next
              <span className="block text-gradient-sunset">Adventure Awaits</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              From pristine beaches to mountain retreats, find the perfect escape for your next unforgettable journey.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <Button variant="hero" size="xl">
                Start Exploring
              </Button>
              <Button variant="outline-light" size="xl">
                View Destinations
              </Button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-20 px-4">
          <div className="container mx-auto">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Featured Destinations
              </h2>
              <p className="text-muted-foreground">
                Handpicked properties for your perfect getaway
              </p>
            </div>
            <Link to="/search">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map((hotel) => (
              <PropertyCard key={hotel.id} {...hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-hero flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Special Offers
              </h2>
              <p className="text-muted-foreground">
                Limited-time deals you don't want to miss
              </p>
            </div>
            <Link to="/promotions">
              <Button variant="ghost" className="gap-2">
                All Offers
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-6">
            {promotions.map((promo) => (
              <PromotionCard key={promo.id} {...promo} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-ocean">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              What Our Travelers Say
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Join thousands of satisfied travelers who've discovered their perfect destinations with TIXR
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src={uniqueStay}
              alt="Unique stay"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/40" />
            <div className="absolute inset-0 flex items-center">
              <div className="px-8 md:px-16 max-w-xl">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                  Ready for Your Next Adventure?
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Sign up today and get exclusive access to members-only deals and personalized travel recommendations.
                </p>
                <Link to="/auth">
                  <Button variant="sunset" size="xl">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
