import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function ProductCard({ product }) {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? "text-primary fill-primary" : "text-muted-foreground"}`}
      />
    ));
  };

  return (
    <Card className="bg-background border-border card-hover" data-testid={`product-card-${product.id}`}>
      <CardHeader className="p-0">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {product.badge && (
            <Badge className="absolute top-2 left-2 bg-primary/10 text-primary" data-testid={`product-badge-${product.id}`}>
              {product.badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg text-foreground" data-testid={`product-name-${product.id}`}>
            {product.name}
          </h3>
          <span className="text-primary font-bold text-lg" data-testid={`product-price-${product.id}`}>
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-muted-foreground text-sm mb-4" data-testid={`product-description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {renderStars(product.rating)}
            <span className="text-muted-foreground text-sm ml-1" data-testid={`product-reviews-${product.id}`}>
              ({product.reviews})
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full bg-primary text-primary-foreground hover:bg-accent transition-colors"
          data-testid={`add-to-cart-${product.id}`}
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
