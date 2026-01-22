import { Phone, Instagram } from "lucide-react";
import flavoraChefLogo from "@/assets/flavora-chef-logo.png";

const Footer = () => {
  const disableImageActions = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };
  return (
    <footer id="contact" className="py-16 bg-card border-t border-border select-none">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <img
              src={flavoraChefLogo}
              alt="Flavora"
              className="h-28 w-auto mx-auto md:mx-0 mb-4"
              onContextMenu={disableImageActions}
              onDragStart={disableImageActions}
            />
            <p className="text-muted-foreground text-sm">
              Authentic Pakistani cuisine made with love and traditional recipes.
              Experience the rich flavors of homemade desi food.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-display font-bold text-foreground mb-6">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              <a
                href="#home"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Home
              </a>
              <a
                href="#menu"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Menu
              </a>
              <a
                href="#gallery"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Gallery
              </a>
              <a
                href="#order"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                How to Order
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-display font-bold text-foreground mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href="https://wa.me/923208274624"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>0320-8274624</span>
              </a>
              <a
                href="https://instagram.com/flavora_foods"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>@flavora_foods</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Flavora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
  
};

export default Footer;