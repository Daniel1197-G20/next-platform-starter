import { useState } from "react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";

const products = [
  {
    id: "1",
    name: "Wildflower Honey",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1558642891-54be180ea339?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Raw, unfiltered wildflower honey (16 oz)",
    rating: 5,
    reviews: 142,
    badge: "BESTSELLER",
    category: "honey",
  },
  {
    id: "2",
    name: "Acacia Honey",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Light, delicate acacia honey (12 oz)",
    rating: 5,
    reviews: 201,
    badge: "PREMIUM",
    category: "honey",
  },
  {
    id: "3",
    name: "Buckwheat Honey",
    price: 27.99,
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Rich, dark buckwheat honey (16 oz)",
    rating: 4,
    reviews: 89,
    category: "honey",
  },
  {
    id: "4",
    name: "Honey Sampler Set",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Three 6oz jars: Wildflower, Acacia, Buckwheat",
    rating: 5,
    reviews: 156,
    badge: "GIFT SET",
    category: "honey",
  },
  {
    id: "5",
    name: "Hand-Rolled Candles",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Pure beeswax candles, set of 4",
    rating: 4,
    reviews: 89,
    category: "candles",
  },
  {
    id: "6",
    name: "Pillar Candle",
    price: 32.99,
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: 'Large pure beeswax pillar (6" x 3")',
    rating: 4,
    reviews: 67,
    category: "candles",
  },
  {
    id: "7",
    name: "Honey Lip Balm Set",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Natural beeswax lip balm, pack of 3",
    rating: 5,
    reviews: 234,
    category: "skincare",
  },
  {
    id: "8",
    name: "Honey Oat Soap",
    price: 16.99,
    image:
      "https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    description: "Handmade honey & oat soap bars, set of 2",
    rating: 4,
    reviews: 123,
    category: "skincare",
  },
];

const categories = [
  { id: "all", name: "All Products" },
  { id: "honey", name: "Honey" },
//   { id: "candles", name: "Candles" },
//   { id: "skincare", name: "Skincare" },
//   { id: "accessories", name: "Accessories" },
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(4); // show 4 items at first

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div data-testid="products-page">
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16" data-testid="products-header">
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6"
              data-testid="products-title"
            >
              Our Premium Products
            </h1>
            <p
              className="text-muted-foreground text-xl max-w-3xl mx-auto"
              data-testid="products-description"
            >
              Discover our complete collection of artisanal honey, beeswax
              products, and bee-related accessories, all crafted with care and
              tradition.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap justify-center gap-4 mb-12"
            data-testid="product-filters"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  activeFilter === category.id ? "default" : "secondary"
                }
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeFilter === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
                onClick={() => {
                  setActiveFilter(category.id);
                  setVisibleCount(4); // reset when switching filter
                }}
                data-testid={`filter-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            data-testid="products-grid"
          >
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          {visibleCount < filteredProducts.length && (
            <div className="text-center mt-12">
              <Button
                className="bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base font-semibold"
                onClick={() => setVisibleCount((prev) => prev + 4)}
                data-testid="load-more-products-button"
              >
                Load More Products
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
