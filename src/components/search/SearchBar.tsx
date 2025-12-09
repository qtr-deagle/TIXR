import { useState } from "react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

export function SearchBar() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const handleSearch = () => {
    navigate(`/search?destination=${encodeURIComponent(destination)}`);
  };

  return (
    <div className="bg-card rounded-2xl shadow-travel-lg p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Destination */}
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Where are you going?"
            className="pl-12"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        {/* Check-in */}
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="date"
            placeholder="Check-in"
            className="pl-12"
          />
        </div>

        {/* Check-out */}
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="date"
            placeholder="Check-out"
            className="pl-12"
          />
        </div>

        {/* Guests & Search */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="number"
              placeholder="Guests"
              className="pl-12"
              min={1}
              defaultValue={2}
            />
          </div>
          <Button variant="hero" size="lg" onClick={handleSearch} className="px-6">
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
