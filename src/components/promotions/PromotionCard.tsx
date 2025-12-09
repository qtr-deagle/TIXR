import { Link } from "react-router-dom";
import { ArrowRight, Percent } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PromotionCardProps {
  id: string;
  title: string;
  description: string;
  discount: number;
  validUntil: string;
  image: string;
  code: string;
}

export function PromotionCard({
  id,
  title,
  description,
  discount,
  validUntil,
  image,
  code,
}: PromotionCardProps) {
  return (
    <Card className="group overflow-hidden border-0 shadow-travel-sm hover:shadow-travel-lg transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-sunset opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-primary-foreground">
              <Percent className="w-8 h-8 mx-auto mb-2" />
              <span className="text-4xl font-bold">{discount}%</span>
              <p className="text-sm opacity-90">OFF</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="font-display text-xl font-semibold text-foreground">
              {title}
            </h3>
            <span className="px-3 py-1 rounded-full bg-ocean/10 text-ocean text-xs font-semibold shrink-0">
              {code}
            </span>
          </div>

          <p className="text-muted-foreground mb-4">{description}</p>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Valid until {validUntil}
            </span>
            <Link to={`/promotions/${id}`}>
              <Button variant="ghost" className="gap-2 text-ocean hover:text-ocean-dark">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
