import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ProductCard from "@/components/ProductCard";
import { Star, Leaf, Recycle, Award, Heart, Mail } from "lucide-react";

const featuredProducts = [
  {
    id: "1",
    name: "Wildflower Honey",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1558642891-54be180ea339?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description:
      "Raw, unfiltered wildflower honey with a complex floral bouquet from diverse meadow sources.",
    rating: 5,
    reviews: 142,
    badge: "BESTSELLER",
    category: "honey",
  },
  {
    id: "2",
    name: "Beeswax Candles",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description:
      "Hand-rolled pure beeswax candles that burn clean and long with a natural honey fragrance.",
    rating: 4,
    reviews: 89,
    category: "candles",
  },
  {
    id: "3",
    name: "Acacia Honey",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description:
      "Light, delicate acacia honey with a crystal-clear appearance and mild, sweet flavor profile.",
    rating: 5,
    reviews: 201,
    badge: "PREMIUM",
    category: "honey",
  },
];

const features = [
  {
    icon: <Leaf className="text-primary text-2xl" />,
    title: "100% Natural",
    description:
      "Pure, raw honey with no additives or processing, straight from our hives.",
  },
  {
    icon: <Recycle className="text-primary text-2xl" />,
    title: "Sustainable",
    description:
      "Eco-friendly beekeeping practices that protect our environment and bees.",
  },
  {
    icon: <Award className="text-primary text-2xl" />,
    title: "Award Winning",
    description:
      "Recognized for excellence in honey production and sustainable practices.",
  },
  {
    icon: <Heart className="text-primary text-2xl" />,
    title: "Family Tradition",
    description:
      "Three generations of beekeeping expertise passed down through our family.",
  },
];

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden honeycomb-pattern"
        data-testid="hero-section"
      >
        <div className="hero-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1
                  className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-tight"
                  data-testid="hero-title"
                >
                  Pure, Natural
                  <br />
                  <span className="text-accent-foreground">Golden Honey</span>
                </h1>
                <p
                  className="mt-6 text-lg sm:text-xl text-primary-foreground/90 max-w-lg"
                  data-testid="hero-description"
                >
                  From our family's sustainable apiaries to your table.
                  Experience the finest artisanal honey crafted with love and
                  tradition.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button
                    className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-base font-semibold"
                    data-testid="shop-now-button"
                  >
                    Shop Now
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent px-8 py-3 text-base font-semibold"
                    data-testid="learn-story-button"
                  >
                    Learn Our Story
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1558642891-54be180ea339?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=900"
                  alt="Golden honey jar with dripping honey"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                  data-testid="hero-image"
                />
                <div
                  className="absolute -bottom-4 -right-4 bg-card p-4 rounded-xl shadow-lg"
                  data-testid="rating-badge"
                >
                  <div className="flex items-center space-x-2">
                    <Star className="text-primary h-5 w-5 fill-primary" />
                    <span className="font-semibold text-foreground">
                      4.9/5 Rating
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    2,000+ Happy Customers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        className="py-20 bg-card"
        data-testid="featured-products-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4"
              data-testid="featured-products-title"
            >
              Featured Products
            </h2>
            <p
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
              data-testid="featured-products-description"
            >
              Discover our most popular honey varieties and artisanal bee
              products, each crafted with care and tradition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              className="bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base font-semibold"
              data-testid="view-all-products-button"
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-20 bg-muted/30"
        data-testid="why-choose-us-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4"
              data-testid="why-choose-us-title"
            >
              Why Choose
            </h2>
            <p
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
              data-testid="why-choose-us-description"
            >
              Our commitment to quality, sustainability, and tradition sets us
              apart in the world of artisanal honey production.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center"
                data-testid={`feature-${index}`}
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        className="py-20 bg-primary/5"
        data-testid="newsletter-section"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-card border-border p-8 lg:p-12">
            <CardContent className="p-0">
              <Mail className="text-primary text-4xl mb-6 mx-auto" />
              <h2
                className="font-serif text-3xl font-bold text-foreground mb-4"
                data-testid="newsletter-title"
              >
                Stay Sweet with Our Newsletter
              </h2>
              <p
                className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto"
                data-testid="newsletter-description"
              >
                Get the latest honey recipes, beekeeping tips, and exclusive
                offers delivered straight to your inbox.
              </p>
              <div className="max-w-md mx-auto flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1"
                  data-testid="newsletter-email-input"
                />
                <Button
                  className="bg-primary text-primary-foreground hover:bg-accent px-6 font-semibold"
                  data-testid="newsletter-subscribe-button"
                >
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
