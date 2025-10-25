import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Trigger animation immediately on mount
    setIsVisible(true);
    
    // Navigate to experience page after animation completes
    const timer = setTimeout(() => {
      navigate('/experience');
    }, 2000); // 2 seconds to enjoy the welcome message

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-bg flex items-center justify-center">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Animated content container */}
      <div 
        className={`relative z-10 text-center transition-all duration-1000 ease-out ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 -translate-y-full'
        }`}
      >
        <h1 className="text-6xl md:text-8xl font-bold text-foreground tracking-tight mb-6">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Welcome to ARious
          </span>
        </h1>
        <p className="text-2xl md:text-4xl text-muted-foreground font-light tracking-wide">
          Learning, Reimagined
        </p>
      </div>

      {/* Subtle glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px]" />
      </div>
    </main>
  );
};

export default Welcome;

