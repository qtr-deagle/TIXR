import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { SlidersHorizontal, MapPin, Star, X } from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import resortPool from "@/assets/resort-pool.jpg";
import uniqueStay from "@/assets/unique-stay.jpg";
import heroImage from "@/assets/hero-beach.jpg";

const allProperties = [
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
  {
    id: "5",
    name: "Tropical Haven Resort",
    location: "Phuket, Thailand",
    price: 380,
    rating: 4.6,
    reviews: 287,
    image: resortPool,
    type: "resort" as const,
  },
  {
    id: "6",
    name: "Mountain View Lodge",
    location: "Swiss Alps",
    price: 420,
    rating: 4.8,
    reviews: 198,
    image: uniqueStay,
    type: "unique" as const,
    discount: 10,
  },
  {
    id: "7",
    name: "Seaside Boutique Hotel",
    location: "Amalfi Coast, Italy",
    price: 550,
    rating: 4.9,
    reviews: 445,
    image: hotelRoom,
    type: "hotel" as const,
  },
  {
    id: "8",
    name: "Desert Oasis Camp",
    location: "Morocco",
    price: 290,
    rating: 4.7,
    reviews: 156,
    image: heroImage,
    type: "unique" as const,
  },
];

export default function Search() {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get("destination") || "";
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);

  const filteredProperties = allProperties.filter((property) => {
    if (selectedTypes.length > 0 && !selectedTypes.includes(property.type)) {
      return false;
    }
    if (property.price < priceRange[0] || property.price > priceRange[1]) {
      return false;
    }
    if (property.rating < minRating) {
      return false;
    }
    return true;
  });

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            {destination ? `Results for "${destination}"` : "Explore Destinations"}
          </h1>
          <p className="text-muted-foreground">
            {filteredProperties.length} properties found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`
              ${showFilters ? "fixed inset-0 z-50 bg-background p-6 overflow-auto" : "hidden"}
              lg:block lg:relative lg:w-72 lg:shrink-0
            `}
          >
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="font-display text-xl font-semibold">Filters</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-8">
              {/* Property Type */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Property Type</h3>
                <div className="space-y-3">
                  {["hotel", "resort", "unique"].map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={selectedTypes.includes(type)}
                        onCheckedChange={() => toggleType(type)}
                      />
                      <span className="text-foreground capitalize">{type === "unique" ? "Unique Stay" : type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={1000}
                  step={10}
                  className="mb-4"
                />
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="h-10"
                    />
                  </div>
                  <span className="text-muted-foreground">to</span>
                  <div className="flex-1">
                    <Input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="h-10"
                    />
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Minimum Rating</h3>
                <div className="flex gap-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <Button
                      key={rating}
                      variant={minRating === rating ? "ocean" : "outline"}
                      size="sm"
                      onClick={() => setMinRating(rating)}
                      className="gap-1"
                    >
                      {rating === 0 ? "Any" : (
                        <>
                          <Star className="w-3 h-3 fill-current" />
                          {rating}+
                        </>
                      )}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSelectedTypes([]);
                  setPriceRange([0, 1000]);
                  setMinRating(0);
                }}
              >
                Clear Filters
              </Button>
            </div>
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => setShowFilters(true)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-16">
                <MapPin className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  No properties found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to see more results
                </p>
                <Button
                  variant="ocean"
                  onClick={() => {
                    setSelectedTypes([]);
                    setPriceRange([0, 1000]);
                    setMinRating(0);
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
