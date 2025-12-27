import { Button } from "@/components/ui/button";
import { Clock, Sun, Moon, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";

const pricingSlots = [
  {
    name: "Morning",
    time: "6 AM - 12 PM",
    price: 1200,
    icon: Sun,
    description: "Best for early risers",
  },
  {
    name: "Day",
    time: "12 PM - 5 PM",
    price: 1000,
    icon: Clock,
    description: "Discounted rates",
  },
  {
    name: "Evening",
    time: "5 PM - 9 PM",
    price: 1800,
    icon: Sunset,
    description: "Peak hours",
    popular: true,
  },
  {
    name: "Night",
    time: "9 PM - 11 PM",
    price: 1500,
    icon: Moon,
    description: "With floodlights",
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Simple <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hourly rates based on time slot. Free parking, changing rooms & drinking water included.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {pricingSlots.map((slot) => (
            <div
              key={slot.name}
              className={cn(
                "relative p-5 rounded-2xl border-2 text-center transition-all hover:-translate-y-1",
                slot.popular
                  ? "border-primary bg-card shadow-glow"
                  : "border-border bg-card shadow-card"
              )}
            >
              {slot.popular && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-accent text-accent-foreground text-xs font-semibold">
                  Popular
                </div>
              )}

              <div className="w-12 h-12 mx-auto rounded-xl bg-secondary flex items-center justify-center mb-3">
                <slot.icon className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-lg font-display font-bold">{slot.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{slot.time}</p>

              <div className="mb-2">
                <span className="text-2xl font-display font-bold text-gradient">
                  रू {slot.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground">/hr</span>
              </div>

              <p className="text-xs text-muted-foreground">{slot.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="hero" size="lg">
            Book Your Slot
          </Button>
          <p className="text-sm text-muted-foreground mt-3">
            Monthly packages available • Contact for bulk bookings
          </p>
        </div>
      </div>
    </section>
  );
};
