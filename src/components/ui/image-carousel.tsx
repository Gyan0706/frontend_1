import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const ImageCarousel = () => {
  const images = [
    { title: "Fresh Ingredients", description: "Track your inventory with ease" },
    { title: "Smart Recipes", description: "AI-powered meal suggestions" },
    { title: "Meal Planning", description: "Plan your week ahead" },
  ];

  return (
    <Carousel className="w-full">
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card className="bg-card/80 backdrop-blur-sm border-border/50">
                <CardContent className="flex aspect-video items-center justify-center p-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{image.title}</h3>
                    <p className="text-muted-foreground">{image.description}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default ImageCarousel;
