import { Utensils, Heart, Leaf } from "lucide-react";

const LifestyleSection = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-foreground mb-4">
          Your Lifestyle, Simplified
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover a smarter way to cook, eat, and live healthier every day
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-4">
            <Utensils className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Easy Cooking</h3>
          <p className="text-muted-foreground">
            Simple recipes tailored to your skill level
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Healthy Living</h3>
          <p className="text-muted-foreground">
            Nutritious meals that fit your dietary needs
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Sustainable</h3>
          <p className="text-muted-foreground">
            Reduce waste and shop smarter
          </p>
        </div>
      </div>
    </div>
  );
};

export default LifestyleSection;
