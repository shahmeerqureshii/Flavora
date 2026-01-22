import { ArrowDown, Phone } from "lucide-react";
import { Button } from "./ui/button";
import heroFood from "@/assets/hero-food.jpg";
import flavoraChefLogo from "@/assets/flavora-chef-logo.png";

const Hero = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/923208274624", "_blank");
  };

  const disableImageActions = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 select-none"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroFood}
          alt="Delicious Pakistani Food"
          className="w-full h-full object-cover select-none pointer-events-none"
          onContextMenu={disableImageActions}
          onDragStart={disableImageActions}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-float">
            <img
              src={flavoraChefLogo}
              alt="Flavora"
              className="h-48 md:h-64 w-auto mx-auto select-none"
              onContextMenu={disableImageActions}
              onDragStart={disableImageActions}
            />
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
            <span className="text-foreground">A Traditional Home</span>{" "}
            <span className="text-gradient-gold">Kitchen Experience</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="whatsapp"
              size="lg"
              onClick={handleWhatsApp}
              className="w-full sm:w-auto"
            >
              <Phone className="w-5 h-5" />
              Order on WhatsApp
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full sm:w-auto"
            >
              <a href="#menu">View Menu</a>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 animate-bounce">
            <a href="#menu" className="text-primary/60 hover:text-primary transition-colors">
              <ArrowDown className="w-8 h-8 mx-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;