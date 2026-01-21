import { Phone, CreditCard, MessageCircle, CheckCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "./ui/button";
import meezanLogo from "@/assets/meezan-bank.png";

const OrderSection = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/923208274624", "_blank");
  };

  const steps = [
    {
      icon: FaWhatsapp,
      title: "1. Contact Us on WhatsApp",
      description: "Send your order details to our WhatsApp number",
    },
    {
      icon: CreditCard,
      title: "2. 100% Advance Payment Required",
      description: "Transfer 100% advance payment to finalize your order",
    },
    {
      icon: CheckCircle,
      title: "3. Order Confirmed",
      description: "Once payment is verified, your order is confirmed!",
    },
  ];

  return (
    <section id="order" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">HOW TO ORDER</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-foreground">Easy</span>{" "}
            <span className="text-gradient-gold">Ordering Process</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Order your favorite dishes in just a few simple steps via WhatsApp
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-8 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-gold"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                <step.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Payment Info Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
              <img
                src={meezanLogo}
                alt="Meezan Bank"
                className="w-24 h-24 object-contain"
              />
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                  Payment Details
                </h3>
                <p className="text-muted-foreground">
                  100% Advance Payment Required to confirm your order
                </p>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-6 mb-6">
              <div className="grid gap-4">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Bank Name</span>
                  <span className="text-foreground font-semibold">Meezan Bank</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Account Title</span>
                  <span className="text-foreground font-semibold">Sohail Ahmed Qureishi</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">Account Number</span>
                  <span className="text-primary font-bold text-lg">
                    15010103506827
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-4">
                After payment, send the screenshot to our WhatsApp for confirmation
              </p>
              <Button
                variant="whatsapp"
                size="lg"
                onClick={handleWhatsApp}
                className="w-full sm:w-auto"
              >
                <Phone className="w-5 h-5" />
                Order on WhatsApp: 0320-8274624
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSection;