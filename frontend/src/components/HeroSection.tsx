import { Home } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="bg-gradient-hero py-20 px-4 text-center animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6 shadow-elegant">
          <Home className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          AI Home Price Predictor
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Get instant, accurate home valuations powered by advanced machine learning. 
          Enter your property details below for a professional price estimate.
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
