import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IceCreamCard } from "@/components/IceCreamCard";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface IceCream {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  stock: number;
  featured: boolean;
}

const Home = () => {
  const [featuredIceCreams, setFeaturedIceCreams] = useState<IceCream[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedIceCreams();

    // Set up realtime subscription
    const channel = supabase
      .channel("icecreams-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "icecreams",
        },
        () => {
          fetchFeaturedIceCreams();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchFeaturedIceCreams = async () => {
    const { data, error } = await supabase
      .from("icecreams")
      .select("*")
      .eq("featured", true)
      .limit(4);

    if (error) {
      console.error("Error fetching featured ice creams:", error);
    } else {
      setFeaturedIceCreams(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Premium Ice Cream Store</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-fade-in">
              Delicious Ice Creams, Anytime!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
              Indulge in our handcrafted ice cream collection. Made with love, served with passion.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-fade-in">
              <Link to="/catalog">
                <Button size="lg" className="gap-2 text-lg px-8">
                  Browse Collection
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
      </section>

      {/* Featured Ice Creams */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Featured Flavors
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our most popular ice cream flavors, handpicked just for you
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredIceCreams.map((iceCream) => (
                <IceCreamCard key={iceCream.id} iceCream={iceCream} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/catalog">
              <Button size="lg" variant="outline" className="gap-2">
                View All Flavors
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Ready to Satisfy Your Sweet Tooth?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Order now and get your favorite ice cream delivered fresh to your door
            </p>
            <Link to="/catalog">
              <Button size="lg" className="gap-2">
                Order Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
