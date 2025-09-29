import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export default function BlogCard({ post }) {
  const getCategoryColor = (category) => {
    const colors = {
      health: "bg-accent/10 text-accent",
      recipes: "bg-secondary/10 text-secondary-foreground",
      beekeeping: "bg-primary/10 text-primary",
      environment: "bg-muted/50 text-muted-foreground",
    };
    return colors[category] || "bg-muted/50 text-muted-foreground";
  };

  return (
    <Card
      className="bg-background border-border card-hover overflow-hidden"
      data-testid={`blog-card-${post.id}`}
    >
      <CardHeader className="p-0">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      </CardHeader>
      <CardContent className="p-6">
        <Badge
          className={`${getCategoryColor(post.category)} text-xs font-medium mb-3`}
          data-testid={`blog-category-${post.id}`}
        >
          {post.category.toUpperCase()}
        </Badge>
        <h3
          className="font-serif text-xl font-bold text-foreground mb-3"
          data-testid={`blog-title-${post.id}`}
        >
          {post.title}
        </h3>
        <p
          className="text-muted-foreground text-sm mb-4"
          data-testid={`blog-excerpt-${post.id}`}
        >
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div
            className="text-muted-foreground text-xs"
            data-testid={`blog-meta-${post.id}`}
          >
            <span>{post.date}</span> • <span>{post.readTime}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary font-medium text-sm hover:text-accent transition-colors p-0"
            data-testid={`blog-read-more-${post.id}`}
          >
            Read More <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
