import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import PredictionResult from "./PredictionResult";
import { API_BASE_URL } from "@/lib/config";

const formSchema = z.object({
  squareFoot: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) > 0, "Must be a positive number"),
  bedrooms: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) > 0, "Must be a positive number"),
  bathrooms: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) > 0, "Must be a positive number"),
  yearBuilt: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) >= 1800 && Number(val) <= new Date().getFullYear(), "Invalid year"),
  lotSize: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) > 0, "Must be a positive number"),
  garageSize: z.string().min(1, "Required").refine(val => !isNaN(Number(val)) && Number(val) >= 0, "Must be a non-negative number"),
  neighborhoodQuality: z.string().min(1, "Please select a quality rating"),
});

type FormData = z.infer<typeof formSchema>;

const PredictionForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const payload = {
        squareFoot: Number(data.squareFoot),
        bedrooms: Number(data.bedrooms),
        bathrooms: Number(data.bathrooms),
        yearBuilt: Number(data.yearBuilt),
        lotSize: Number(data.lotSize),
        garageSize: Number(data.garageSize),
        neighborhoodQuality: Number(data.neighborhoodQuality),
      };

      const res = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const detail = await res.text();
        throw new Error(detail || `Request failed with ${res.status}`);
      }

      const json = (await res.json()) as { price: number };
      setPrediction(json.price);
      toast.success("Price prediction generated successfully!");
    } catch (err: any) {
      toast.error(`Prediction failed: ${err.message || err}`);
      setPrediction(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Card className="p-8 shadow-card animate-fade-in">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Square Foot */}
            <div className="space-y-2">
              <Label htmlFor="squareFoot">Square Footage</Label>
              <Input
                id="squareFoot"
                type="number"
                placeholder="e.g., 2000"
                {...register("squareFoot")}
                className="transition-all hover:border-primary/50"
              />
              {errors.squareFoot && (
                <p className="text-sm text-destructive">{errors.squareFoot.message}</p>
              )}
            </div>

            {/* Bedrooms */}
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Number of Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                placeholder="e.g., 3"
                {...register("bedrooms")}
                className="transition-all hover:border-primary/50"
              />
              {errors.bedrooms && (
                <p className="text-sm text-destructive">{errors.bedrooms.message}</p>
              )}
            </div>

            {/* Bathrooms */}
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Number of Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                step="0.5"
                placeholder="e.g., 2.5"
                {...register("bathrooms")}
                className="transition-all hover:border-primary/50"
              />
              {errors.bathrooms && (
                <p className="text-sm text-destructive">{errors.bathrooms.message}</p>
              )}
            </div>

            {/* Year Built */}
            <div className="space-y-2">
              <Label htmlFor="yearBuilt">Year Built</Label>
              <Input
                id="yearBuilt"
                type="number"
                placeholder="e.g., 2005"
                {...register("yearBuilt")}
                className="transition-all hover:border-primary/50"
              />
              {errors.yearBuilt && (
                <p className="text-sm text-destructive">{errors.yearBuilt.message}</p>
              )}
            </div>

            {/* Lot Size */}
            <div className="space-y-2">
              <Label htmlFor="lotSize">Lot Size (sq ft)</Label>
              <Input
                id="lotSize"
                type="number"
                placeholder="e.g., 5000"
                {...register("lotSize")}
                className="transition-all hover:border-primary/50"
              />
              {errors.lotSize && (
                <p className="text-sm text-destructive">{errors.lotSize.message}</p>
              )}
            </div>

            {/* Garage Size */}
            <div className="space-y-2">
              <Label htmlFor="garageSize">Garage Size (cars)</Label>
              <Input
                id="garageSize"
                type="number"
                placeholder="e.g., 2"
                {...register("garageSize")}
                className="transition-all hover:border-primary/50"
              />
              {errors.garageSize && (
                <p className="text-sm text-destructive">{errors.garageSize.message}</p>
              )}
            </div>

            {/* Neighborhood Quality */}
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="neighborhoodQuality">Neighborhood Quality</Label>
              <Select
                onValueChange={(value) => setValue("neighborhoodQuality", value)}
              >
                <SelectTrigger className="transition-all hover:border-primary/50">
                  <SelectValue placeholder="Select quality rating (1-10)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 - Poor</SelectItem>
                  <SelectItem value="2">2 - Below Average</SelectItem>
                  <SelectItem value="3">3 - Fair</SelectItem>
                  <SelectItem value="4">4 - Moderate</SelectItem>
                  <SelectItem value="5">5 - Average</SelectItem>
                  <SelectItem value="6">6 - Above Average</SelectItem>
                  <SelectItem value="7">7 - Good</SelectItem>
                  <SelectItem value="8">8 - Very Good</SelectItem>
                  <SelectItem value="9">9 - Excellent</SelectItem>
                  <SelectItem value="10">10 - Outstanding</SelectItem>
                </SelectContent>
              </Select>
              {errors.neighborhoodQuality && (
                <p className="text-sm text-destructive">{errors.neighborhoodQuality.message}</p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-primary hover:opacity-90 transition-all shadow-elegant text-lg py-6"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Calculating...
              </>
            ) : (
              <>
                <TrendingUp className="mr-2 h-5 w-5" />
                Get Price Prediction
              </>
            )}
          </Button>
        </form>
      </Card>

      {prediction !== null && <PredictionResult price={prediction} />}
    </div>
  );
};

export default PredictionForm;
