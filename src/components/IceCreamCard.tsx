import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface IceCream {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  stock: number;
}

export const IceCreamCard = ({ iceCream }: { iceCream: IceCream }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: iceCream.id,
      name: iceCream.name,
      price: iceCream.price,
      image_url: iceCream.image_url,
    });
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-card border-border">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={iceCream.image_url || "/placeholder.svg"}
          alt={iceCream.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {iceCream.stock <= 5 && iceCream.stock > 0 && (
          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
            Low Stock
          </Badge>
        )}
        {iceCream.stock === 0 && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
            Out of Stock
          </Badge>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-foreground">{iceCream.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {iceCream.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ${iceCream.price.toFixed(2)}
          </span>
          <Button
            onClick={handleAddToCart}
            disabled={iceCream.stock === 0}
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
};
