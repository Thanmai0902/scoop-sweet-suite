import { useEffect, useState } from "react";
import { IceCreamCard } from "@/components/IceCreamCard";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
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

const Catalog = () => {
  const [iceCreams, setIceCreams] = useState<IceCream[]>([]);
  const [filteredIceCreams, setFilteredIceCreams] = useState<IceCream[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchIceCreams();

    // Set up realtime subscription
    const channel = supabase
      .channel("icecreams-catalog")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "icecreams",
        },
        () => {
          fetchIceCreams();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    filterIceCreams();
  }, [searchQuery, iceCreams]);

  const fetchIceCreams = async () => {
    const { data, error } = await supabase
      .from("icecreams")
      .select("*")
      .order("name");

    if (error) {
      console.error("Error fetching ice creams:", error);
    } else {
      setIceCreams(data || []);
      setFilteredIceCreams(data || []);
    }
    setLoading(false);
  };

  const filterIceCreams = () => {
    if (!searchQuery.trim()) {
      setFilteredIceCreams(iceCreams);
      return;
    }

    const filtered = iceCreams.filter(
      (iceCream) =>
        iceCream.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        iceCream.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredIceCreams(filtered);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Collection
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Explore our complete range of delicious ice cream flavors
            </p>

            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search ice creams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : filteredIceCreams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIceCreams.map((iceCream) => (
                <IceCreamCard key={iceCream.id} iceCream={iceCream} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No ice creams found matching your search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
