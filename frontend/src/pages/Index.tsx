import HeroSection from "@/components/HeroSection";
import PredictionForm from "@/components/PredictionForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <PredictionForm />
      
      <footer className="py-8 text-center text-muted-foreground border-t mt-16">
        <p className="text-sm">
          Powered by advanced machine learning algorithms for accurate predictions
        </p>
      </footer>
    </div>
  );
};

export default Index;
