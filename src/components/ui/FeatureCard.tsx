import { ChefHat, Calendar, ShoppingCart } from "lucide-react";

const FeatureCard = () => {
  const features = [
    {
      icon: ChefHat,
      title: "Smart Recipes",
      description: "Get personalized recipe suggestions based on your preferences and inventory",
    },
    {
      icon: Calendar,
      title: "Meal Planning",
      description: "Plan your meals for the week and never wonder what's for dinner",
    },
    {
      icon: ShoppingCart,
      title: "Inventory Tracking",
      description: "Keep track of ingredients and reduce food waste",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div
            key={index}
            className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4">
              <Icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default FeatureCard;
