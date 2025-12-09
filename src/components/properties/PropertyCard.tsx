import { Link } from "react-router-dom";
import { Star, MapPin, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  type: "hotel" | "resort" | "unique";
  discount?: number;
}

export function PropertyCard({
  id,
  name,
  location,
  price,
  rating,
  reviews,
  image,
  type,
  discount,
}: PropertyCardProps) {
  const typeLabels = {
    hotel: "Hotel",
    resort: "Resort",
    unique: "Unique Stay",
  };

  return (
    <Card className="group overflow-hidden border-0 shadow-travel-sm hover:shadow-travel-lg transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        
        {/* Type Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm text-xs font-medium text-foreground">
          {typeLabels[type]}
        </span>

        {/* Discount Badge */}
        {discount && (
          <span className="absolute top-4 right-14 px-3 py-1 rounded-full bg-sunset text-accent-foreground text-xs font-bold">
            -{discount}%
          </span>
        )}

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-sunset hover:bg-card"
        >
          <Heart className="w-4 h-4" />
        </Button>

        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <div className="flex items-baseline gap-1">
            {discount && (
              <span className="text-primary-foreground/60 line-through text-sm">
                ${Math.round(price / (1 - discount / 100))}
              </span>
            )}
            <span className="text-2xl font-bold text-primary-foreground">${price}</span>
            <span className="text-primary-foreground/80 text-sm">/night</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-4 h-4 fill-sunset text-sunset" />
            <span className="font-medium text-foreground">{rating}</span>
            <span className="text-muted-foreground text-sm">({reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>

        <Link to={`/property/${id}`}>
          <Button variant="outline" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </Card>
  );
}
