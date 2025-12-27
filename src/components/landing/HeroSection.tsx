import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Shield, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import heroImage from "@/assets/hero-futsal.jpg";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Futsal Hub Logo" className="w-10 h-10 object-contain" />
          <span className="font-display font-bold text-xl text-foreground">FutsalHub</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/admin">
            <Button variant="outline" size="sm">
              Admin Login
            </Button>
          </Link>
          <a href="#booking">
            <Button variant="hero" size="sm">
              Book Now
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Futsal court" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
      </div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6 animate-slide-up">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-secondary-foreground">Nepal's Premier Futsal Booking Platform</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 animate-slide-up animate-delay-100 text-background">
            Book Your Perfect
            <span className="block text-gradient">Futsal Court</span>
          </h1>

          <p className="text-lg md:text-xl text-background/80 max-w-2xl mx-auto mb-8 animate-slide-up animate-delay-200">
            Reserve premium futsal courts in Kathmandu, Pokhara, and across Nepal.
            Easy booking, transparent pricing, and instant confirmation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-300">
            <a href="#booking">
              <Button variant="hero" size="xl">
                Book Your Slot
              </Button>
            </a>
            <a href="#pricing">
              <Button variant="outline-light" size="xl">
                View Pricing
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 animate-slide-up animate-delay-400">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-background">500+</div>
              <div className="text-sm text-background/70">Weekly Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-background">15+</div>
              <div className="text-sm text-background/70">Partner Venues</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-background">4.9★</div>
              <div className="text-sm text-background/70">User Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FeaturesSection = () => {
  const features = [
    {
      icon: Clock,
      title: "Instant Booking",
      description: "Book your preferred time slot in seconds. Real-time availability, no waiting.",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Pay via eSewa, Khalti, or bank transfer. Your transactions are always safe.",
    },
    {
      icon: MapPin,
      title: "Multiple Locations",
      description: "Find courts near you across Kathmandu Valley, Pokhara, Chitwan, and more.",
    },
    {
      icon: Phone,
      title: "24/7 Support",
      description: "Our team is always ready to help you with bookings and inquiries.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Why Choose <span className="text-gradient">FutsalHub?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The most trusted futsal booking platform in Nepal with thousands of happy players.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
