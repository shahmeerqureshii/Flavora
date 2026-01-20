import { useState, useEffect } from "react";
import flavoraChefLogo from "@/assets/flavora-chef-logo.png";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center">
      {/* Logo with pulse animation */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <img
          src={flavoraChefLogo}
          alt="Flavora"
          className="h-32 w-auto object-contain relative z-10 animate-float"
        />
      </div>

      {/* Food icons animation */}
      <div className="flex gap-4 mb-8">
        {["🍛", "🍖", "🥘", "🍲", "🧆"].map((emoji, index) => (
          <span
            key={index}
            className="text-3xl animate-bounce"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Loading text */}
      <p className="text-primary font-display text-xl mb-4">
        Preparing your feast...
      </p>

      {/* Progress bar */}
      <div className="w-64 h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-gold transition-all duration-100 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress percentage */}
      <p className="text-muted-foreground text-sm mt-2">{progress}%</p>
    </div>
  );
};

export default LoadingScreen;