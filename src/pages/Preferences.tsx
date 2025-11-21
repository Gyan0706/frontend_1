import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InventoryItem {
  ingredient_name: string;
  quantity: string;
  unit: string;
}

const Preferences = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [favouriteFoods, setFavouriteFoods] = useState<string[]>([""]);
  const [dislikes, setDislikes] = useState<string[]>([""]);
  const [allergies, setAllergies] = useState<string[]>([""]);
  const [inventory, setInventory] = useState<InventoryItem[]>([
    { ingredient_name: "", quantity: "", unit: "grams" },
  ]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadPreferences();
    loadInventory();
  }, []);

  // =============================
  // LOAD PREFERENCES
  // =============================
  const loadPreferences = async () => {
    const res = await fetch("http://localhost:5000/api/preferences", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (data) {
      setFavouriteFoods(data?.favourite_foods?.length ? data.favourite_foods : [""]);
      setDislikes(data?.dislikes?.length ? data.dislikes : [""]);
      setAllergies(data?.allergies?.length ? data.allergies : [""]);
    }
  };

  // =============================
  // LOAD INVENTORY
  // =============================
  const loadInventory = async () => {
    const res = await fetch("http://localhost:5000/api/inventory", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (Array.isArray(data) && data.length > 0) {
      setInventory(
        data.map((item) => ({
          ingredient_name: item.ingredient_name,
          quantity: item.quantity.toString(),
          unit: item.unit,
        }))
      );
    }
  };

  // =============================
  // FIELD HELPERS
  // =============================
  const addField = (setter: any) => setter((prev: string[]) => [...prev, ""]);
  const removeField = (setter: any, index: number) =>
    setter((prev: string[]) => prev.filter((_, i) => i !== index));
  const updateField = (setter: any, index: number, value: string) =>
    setter((prev: string[]) => prev.map((el, i) => (i === index ? value : el)));

  const addInventoryItem = () =>
    setInventory((prev) => [...prev, { ingredient_name: "", quantity: "", unit: "grams" }]);

  const removeInventoryItem = async (index: number) => {
    const name = inventory[index].ingredient_name;

    if (name.trim()) {
      await fetch(`http://localhost:5000/api/inventory/${name}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    setInventory((prev) => prev.filter((_, i) => i !== index));
  };

  const updateInventoryItem = (index: number, field: keyof InventoryItem, value: string) =>
    setInventory((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );

  // =============================
  // SUBMIT HANDLER
  // =============================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // SAVE PREFERENCES
      await fetch("http://localhost:5000/api/preferences", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          favourite_foods: favouriteFoods.filter((f) => f.trim()),
          dislikes: dislikes.filter((d) => d.trim()),
          allergies: allergies.filter((a) => a.trim()),
        }),
      });

      // SAVE INVENTORY (one by one)
      for (const item of inventory) {
        if (!item.ingredient_name.trim()) continue;

        await fetch("http://localhost:5000/api/inventory", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ingredient_name: item.ingredient_name,
            quantity: Number(item.quantity),
            unit: item.unit,
          }),
        });
      }

      toast({ title: "Success", description: "Preferences saved!" });
      navigate("/");

    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }

    setLoading(false);
  };

  // =============================
  // UI
  // =============================
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-card p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold mb-6">Food Preferences</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* FAVOURITE FOODS */}
          <section>
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Favourite Foods</h2>
              <Button type="button" variant="outline" onClick={() => addField(setFavouriteFoods)}>
                <Plus className="w-4 h-4" /> Add
              </Button>
            </div>

            {favouriteFoods.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  value={item}
                  onChange={(e) => updateField(setFavouriteFoods, i, e.target.value)}
                  placeholder="e.g., Pizza"
                />
                {favouriteFoods.length > 1 && (
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeField(setFavouriteFoods, i)}>
                    <X />
                  </Button>
                )}
              </div>
            ))}
          </section>

          {/* DISLIKES */}
          <section>
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Dislikes</h2>
              <Button type="button" variant="outline" onClick={() => addField(setDislikes)}>
                <Plus className="w-4 h-4" /> Add
              </Button>
            </div>

            {dislikes.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  value={item}
                  onChange={(e) => updateField(setDislikes, i, e.target.value)}
                  placeholder="e.g., Mushrooms"
                />
                {dislikes.length > 1 && (
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeField(setDislikes, i)}>
                    <X />
                  </Button>
                )}
              </div>
            ))}
          </section>

          {/* ALLERGIES */}
          <section>
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Allergies</h2>
              <Button type="button" variant="outline" onClick={() => addField(setAllergies)}>
                <Plus className="w-4 h-4" /> Add
              </Button>
            </div>

            {allergies.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  value={item}
                  onChange={(e) => updateField(setAllergies, i, e.target.value)}
                  placeholder="e.g., Peanuts"
                />
                {allergies.length > 1 && (
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeField(setAllergies, i)}>
                    <X />
                  </Button>
                )}
              </div>
            ))}
          </section>

          {/* INVENTORY */}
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

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Save Preferences"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Preferences;
