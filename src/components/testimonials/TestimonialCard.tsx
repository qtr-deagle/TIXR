import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

interface TestimonialCardProps {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export function TestimonialCard({
  name,
  location,
  avatar,
  rating,
  text,
  date,
}: TestimonialCardProps) {
  return (
    <Card className="p-6 border-0 shadow-travel-sm hover:shadow-travel-md transition-all duration-300">
      {/* Quote Icon */}
      <Quote className="w-10 h-10 text-ocean/20 mb-4" />

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "fill-sunset text-sunset" : "text-muted"
            }`}
          />
        ))}
      </div>

      {/* Text */}
      <p className="text-foreground mb-6 leading-relaxed">{text}</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{location}</p>
        </div>
        <span className="ml-auto text-sm text-muted-foreground">{date}</span>
      </div>
    </Card>
  );
}
