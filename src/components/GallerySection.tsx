import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import flavoraChefLogo from "@/assets/flavora-chef-logo.png";
import chickenBiryani from "@/assets/dishes/chicken-biryani.jpg";
import muttonKarahi from "@/assets/dishes/mutton-karahi.jpg";
import beefNihari from "@/assets/dishes/beef-nihari.jpg";
import alooParatha from "@/assets/dishes/aloo-paratha.jpg";
import frozenSamosa from "@/assets/dishes/frozen-samosa.jpeg";
import frozenRoll from "@/assets/dishes/frozen-spring-roll.jpeg";
import gajarHalwa from "@/assets/dishes/gajar-halwa.jpeg";
import lasagna from "@/assets/dishes/lasagna.jpeg";
import shamikabab from "@/assets/dishes/shami-kabab.jpg";

interface GalleryImage {
  src: string;
  title: string;
  category: string;
  description: string;
}

const galleryImages: GalleryImage[] = [
  { src: chickenBiryani, title: "Chicken Biryani", category: "Chicken", description: "Aromatic rice with tender chicken pieces" },
  { src: muttonKarahi, title: "Mutton Karahi", category: "Mutton", description: "Spicy mutton curry in traditional karahi" },
  { src: lasagna, title: "Lasagna", category: "Beef & Chicken", description: "Hearty beef and chicken lasagna in a traditional aluminum foil container" },
  { src: beefNihari, title: "Beef Nihari", category: "Beef", description: "Slow-cooked beef stew with rich gravy" },
  { src: alooParatha, title: "Aloo Paratha", category: "Paratha", description: "Crispy stuffed potato flatbread" },
  { src: frozenSamosa, title: "Samosa", category: "Frozen", description: "Crispy fried appetizers" },
  { src: frozenRoll, title: "Spring Rolls", category: "Frozen", description: "Crispy fried appetizers" },
  { src: gajarHalwa, title: "Gajar Halwa", category: "Halwa", description: "Sweet carrot pudding with nuts" },
  { src: shamikabab, title: "Shami Kabab", category: "Beef & Chicken", description: "Spicy beef and chicken kababs" },
];

const GallerySection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
  };

  const disableImageActions = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <section id="gallery" className="py-20 bg-secondary/30 select-none">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <img
              src={flavoraChefLogo}
              alt="Flavora"
              className="h-24 w-auto mx-auto mb-6"
              onContextMenu={disableImageActions}
              onDragStart={disableImageActions}
            />
            <p className="text-primary font-medium mb-2">OUR GALLERY</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-gradient-gold">Home Made Food</span>
            </h2>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-foreground">Our Signature</span>{" "}
              <span className="text-gradient-gold">Dishes</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a closer look at our delicious offerings. Click on any image
              to view it in full detail.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-gold"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-primary text-sm font-medium">
                      {image.category}
                    </span>
                    <h3 className="text-foreground font-display font-bold text-xl">
                      {image.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      {image.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 z-50 p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div
            className="max-w-3xl max-h-[85vh] mx-16 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[currentIndex].src}
              alt={galleryImages[currentIndex].title}
              className="w-full h-auto rounded-2xl shadow-2xl"
              onContextMenu={disableImageActions}
              onDragStart={disableImageActions}
            />
            <div className="text-center mt-6 bg-card/80 backdrop-blur-sm rounded-xl p-4">
              <span className="text-primary font-medium text-sm">
                {galleryImages[currentIndex].category}
              </span>
              <h3 className="text-foreground font-display font-bold text-2xl">
                {galleryImages[currentIndex].title}
              </h3>
              <p className="text-muted-foreground mt-1">
                {galleryImages[currentIndex].description}
              </p>
              <p className="text-primary/60 text-sm mt-3">
                {currentIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 z-50 p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
};

export default GallerySection;