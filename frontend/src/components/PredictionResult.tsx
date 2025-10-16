import { Card } from "@/components/ui/card";
import { DollarSign, TrendingUp, Home } from "lucide-react";

interface PredictionResultProps {
  price: number;
}

const PredictionResult = ({ price }: PredictionResultProps) => {
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

  const priceRange = {
    low: new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price * 0.95),
    high: new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price * 1.05),
  };

  return (
    <Card className="mt-8 p-8 shadow-elegant animate-fade-in bg-gradient-primary text-primary-foreground">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-2xl mb-4">
          <Home className="w-8 h-8 text-accent-foreground" />
        </div>
        
        <h2 className="text-2xl font-semibold">Predicted Home Value</h2>
        
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <DollarSign className="w-10 h-10" />
            <p className="text-6xl font-bold">{formattedPrice}</p>
          </div>
          <p className="text-primary-foreground/80 text-lg">
            Estimated Price
          </p>
        </div>

        <div className="pt-6 border-t border-primary-foreground/20">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <p className="text-lg font-medium">Estimated Range</p>
          </div>
          <p className="text-2xl font-semibold">
            {priceRange.low} - {priceRange.high}
          </p>
          <p className="text-sm text-primary-foreground/70 mt-2">
            Based on current market conditions and property features
          </p>
        </div>
      </div>
    </Card>
  );
};

export default PredictionResult;
