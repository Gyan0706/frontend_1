import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Leaf, Eye, EyeOff, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InventoryItem {
  ingredient_name: string;
  quantity: string;
  unit: string;
}

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // --- Inventory state
  const [inventory, setInventory] = useState<InventoryItem[]>([
    { ingredient_name: "", quantity: "", unit: "grams" },
  ]);

  // --- Inventory helpers
  const addInventoryItem = () =>
    setInventory([...inventory, { ingredient_name: "", quantity: "", unit: "grams" }]);

  const updateInventoryItem = (index: number, field: keyof InventoryItem, value: string) => {
    const updated = [...inventory];
    updated[index][field] = value;
    setInventory(updated);
  };

  const removeInventoryItem = (index: number) => {
    setInventory(inventory.filter((_, i) => i !== index));
  };

  // -----------------------
  // FORM HANDLERS
  // -----------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match!",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          inventory: inventory.filter((i) => i.ingredient_name.trim()), // send only filled inventory items
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast({
          title: "Error",
          description: data.message || "Failed to create account",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      toast({
        title: "Success!",
        description: data.message || "Account created successfully. Please complete your preferences.",
      });

      navigate("/preferences");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Server error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  // -----------------------
  // RENDER
  // -----------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow mb-4 animate-glow">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Create Account</h1>
          <p className="text-muted-foreground mt-2">Join us today and get started</p>
        </div>

        {/* Signup Form */}
        <div className="bg-card rounded-2xl shadow-xl p-8 border border-border/50 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* NAME */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-background border-border focus:border-primary transition-colors"
              />
            </div>

            {/* EMAIL */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-background border-border focus:border-primary transition-colors"
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="bg-background border-border focus:border-primary transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="bg-background border-border focus:border-primary transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* TERMS */}
            <div className="flex items-start gap-2">
              <input 
                type="checkbox" 
                required 
                className="mt-1 rounded border-border text-primary focus:ring-primary" 
              />
              <span className="text-xs text-muted-foreground">
                I agree to the Terms of Service and Privacy Policy
              </span>
            </div>

            {/* ============================== */}
            {/*          INVENTORY             */}
            {/* ============================== */}
            <section>
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold">Inventory</h2>
                <Button type="button" variant="outline" onClick={addInventoryItem}>
                  <Plus className="w-4 h-4" /> Add
                </Button>
              </div>

              {inventory.map((item, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <Input
                    value={item.ingredient_name}
                    placeholder="Ingredient"
                    onChange={(e) => updateInventoryItem(i, "ingredient_name", e.target.value)}
                  />
                  <Input
                    value={item.quantity}
                    placeholder="Qty"
                    type="number"
                    onChange={(e) => updateInventoryItem(i, "quantity", e.target.value)}
                  />
                  <select
                    value={item.unit}
                    onChange={(e) => updateInventoryItem(i, "unit", e.target.value)}
                    className="border rounded px-2"
                  >
                    <option value="grams">g</option>
                    <option value="kilograms">kg</option>
                    <option value="milliliters">ml</option>
                    <option value="liters">L</option>
                    <option value="pieces">pcs</option>
                  </select>

                  <Button type="button" variant="ghost" size="icon" onClick={() => removeInventoryItem(i)}>
                    <X />
                  </Button>
                </div>
              ))}
            </section>

            {/* CREATE ACCOUNT BUTTON */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 text-primary-foreground font-semibold"
              size="lg"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>

          </form>

          {/* LOGIN LINK */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:text-primary-glow font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Signup;
