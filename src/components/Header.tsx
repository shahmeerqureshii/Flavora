import { useState } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { Button } from "./ui/button";
import flavoraChefLogo from "@/assets/flavora-chef-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "How to Order", href: "#order" },
    { label: "Contact", href: "#contact" },
  ];
  
  const handleInstagram = () => {
    window.open("https://instagram.com/flavora_foods", "_blank");
  };

  const disableImageActions = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border select-none">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <img
              src={flavoraChefLogo}
              alt="Flavora"
              className="h-16 w-auto object-contain"
              onContextMenu={disableImageActions}
              onDragStart={disableImageActions}
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4" onContextMenu={disableImageActions} onDragStart={disableImageActions}>
            <Button variant="gold" onClick={handleInstagram}>
              <Instagram className="w-4 h-4" />
              Follow Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in-up">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              <Button variant="gold" onClick={handleInstagram} className="mt-4">
                <Instagram className="w-4 h-4" />
                Follow on Instagram
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;