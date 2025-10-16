import { Card } from "@/components/ui/card";
import { Heart, Award, Leaf } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            About Scoop Suite
          </h1>
          <p className="text-muted-foreground text-lg">
            Crafting happiness, one scoop at a time
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-12">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <p className="text-foreground leading-relaxed mb-4">
              Welcome to Scoop Suite, where passion meets flavor! Since our founding, we've been 
              dedicated to creating the finest handcrafted ice cream using only the best ingredients. 
              Our journey began with a simple mission: to bring joy and sweetness to every moment.
            </p>
            <p className="text-foreground leading-relaxed">
              Every flavor in our collection is carefully crafted by our expert artisans who pour 
              their heart into each batch. We believe that ice cream is more than just a dessert – 
              it's an experience that brings people together and creates lasting memories.
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Made with Love</h3>
            <p className="text-muted-foreground">
              Each batch is crafted with care and passion by our expert team
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Premium Quality</h3>
            <p className="text-muted-foreground">
              Only the finest ingredients make it into our ice cream
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Sustainably Sourced</h3>
            <p className="text-muted-foreground">
              We partner with local farms for fresh, sustainable ingredients
            </p>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Our Promise</h2>
          <p className="text-foreground leading-relaxed">
            At Scoop Suite, we're committed to delivering not just ice cream, but moments of pure 
            happiness. Whether you're celebrating a special occasion or simply treating yourself, 
            we promise to make every bite memorable. Thank you for being part of our sweet journey!
          </p>
        </Card>
      </div>
    </div>
  );
};

export default About;
