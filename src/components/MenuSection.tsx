import { useState } from "react";
import { menuData, MenuCategory } from "@/data/menuData";
import { cn } from "@/lib/utils";

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("chicken");

  const activeMenu = menuData.find((cat) => cat.id === activeCategory);

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  return (
    <section id="menu" className="py-20 bg-secondary/30 select-none">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">OUR MENU</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gradient-gold">Desi Mood</span>{" "}
            <span className="text-foreground">Menu</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of authentic Pakistani dishes,
            prepared with love and traditional recipes.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-300",
                activeCategory === category.id
                  ? "bg-gradient-gold text-primary-foreground shadow-gold"
                  : "bg-card text-foreground hover:bg-muted border border-border"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Menu Content */}
        {activeMenu && (
          <div className="max-w-4xl mx-auto">
            {/* Category Info */}
            <div className="text-center mb-8">
              {activeMenu.subtitle && (
                <p className="text-primary font-display italic text-lg mb-1">
                  {activeMenu.subtitle}
                </p>
              )}
              <h3 className="text-3xl font-display font-bold text-gradient-gold mb-2">
                {activeMenu.title}
              </h3>
              {activeMenu.servingInfo && (
                <p className="text-muted-foreground text-sm">
                  {activeMenu.servingInfo}
                </p>
              )}
            </div>

            {/* Menu Items */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-lg">
              <div className="space-y-4">
                {activeMenu.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                  >
                    <span className="text-foreground font-medium flex-1">
                      {item.name}
                    </span>
                    <span className="text-primary font-bold whitespace-nowrap ml-4">
                      {item.price
                        ? formatPrice(item.price)
                        : item.halfPrice && item.fullPrice
                        ? `${formatPrice(item.halfPrice)} / ${formatPrice(item.fullPrice)}`
                        : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;