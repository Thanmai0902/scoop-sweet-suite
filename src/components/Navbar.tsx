import { Link } from "react-router-dom";
import { ShoppingCart, User, Home, IceCream, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  cartItemCount?: number;
  isAuthenticated?: boolean;
}

export const Navbar = ({ cartItemCount = 0, isAuthenticated = false }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <IceCream className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Scoop Suite
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-2">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link to="/catalog" className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-2">
              <IceCream className="h-4 w-4" />
              Catalog
            </Link>
            <Link to="/about" className="text-foreground/80 hover:text-primary transition-colors flex items-center gap-2">
              <Info className="h-4 w-4" />
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/cart">
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
            <Link to={isAuthenticated ? "/profile" : "/auth"}>
              <Button variant={isAuthenticated ? "default" : "outline"} size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center gap-4 mt-4 pt-4 border-t border-border">
          <Link to="/" className="text-sm text-foreground/80 hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/catalog" className="text-sm text-foreground/80 hover:text-primary transition-colors">
            Catalog
          </Link>
          <Link to="/about" className="text-sm text-foreground/80 hover:text-primary transition-colors">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
};
