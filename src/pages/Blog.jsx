import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import BlogCard from "../components/BlogCard";
import { Bell } from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "5 Science-Backed Health Benefits of Raw Honey",
    excerpt:
      "Explore the latest research on honey's antibacterial properties, antioxidant content, and digestive benefits.",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "health",
    date: "March 10, 2024",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Honey-Glazed Salmon with Spring Vegetables",
    excerpt:
      "A delicious and healthy dinner recipe featuring our wildflower honey as the star ingredient.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "recipes",
    date: "March 8, 2024",
    readTime: "8 min read",
  },
  {
    id: "3",
    title: "Understanding Bee Communication: The Waggle Dance",
    excerpt:
      "Learn about the fascinating ways bees communicate location and quality of food sources to their hive mates.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "beekeeping",
    date: "March 5, 2024",
    readTime: "6 min read",
  },
  {
    id: "4",
    title: "Creating Pollinator-Friendly Gardens: A Beginner's Guide",
    excerpt:
      "Simple steps you can take to support local bee populations and create a thriving ecosystem in your backyard.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "environment",
    date: "March 3, 2025",
    readTime: "7 min read",
  },
  {
    id: "5",
    title: "Homemade Honey Granola: Perfect for Breakfast",
    excerpt:
      "Start your day right with this crunchy, naturally sweetened granola made with our pure wildflower honey.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "recipes",
    date: "March 1, 2024",
    readTime: "4 min read",
  },
  {
    id: "6",
    title: "Natural Immune Support: Honey's Role in Wellness",
    excerpt:
      "Discover how incorporating raw honey into your daily routine can support your immune system naturally.",
    image:
      "https://images.unsplash.com/photo-1564594985645-4427056e22e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    category: "health",
    date: "February 28, 2024",
    readTime: "6 min read",
  },
];

const categories = [
  { id: "all", name: "All Articles" },
  { id: "beekeeping", name: "Beekeeping" },
  { id: "health", name: "Health & Wellness" },
  { id: "recipes", name: "Recipes" },
  { id: "environment", name: "Environment" },
];

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts =
    activeFilter === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeFilter);

  const featuredPost = {
    title: "The Art of Sustainable Beekeeping: Our 2024 Practices",
    excerpt:
      "Discover how we're implementing cutting-edge sustainable practices to ensure healthy hives and premium honey production while protecting our local ecosystem.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    author: "Michael Henderson",
    authorImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    date: "March 15, 2024",
  };

  return (
    <div data-testid="blog-page">
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16" data-testid="blog-header">
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6"
              data-testid="blog-title"
            >
              The Buzz Blog
            </h1>
            <p
              className="text-muted-foreground text-xl max-w-3xl mx-auto"
              data-testid="blog-description"
            >
              Discover the fascinating world of bees, learn about honey's
              amazing benefits, and get inspired with delicious recipes.
            </p>
          </div>

          {/* Featured Article */}
          <Card
            className="bg-muted/30 overflow-hidden mb-16"
            data-testid="featured-article"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div>
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                  data-testid="featured-article-image"
                />
              </div>
              <CardContent className="p-8 lg:p-12">
                <div className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full mb-4">
                  FEATURED
                </div>
                <h2
                  className="font-serif text-3xl font-bold text-foreground mb-4"
                  data-testid="featured-article-title"
                >
                  {featuredPost.title}
                </h2>
                <p
                  className="text-muted-foreground mb-6"
                  data-testid="featured-article-excerpt"
                >
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={featuredPost.authorImage}
                      alt={featuredPost.author}
                      className="w-10 h-10 rounded-full object-cover"
                      data-testid="featured-article-author-image"
                    />
                    <div>
                      <p
                        className="font-medium text-foreground text-sm"
                        data-testid="featured-article-author"
                      >
                        {featuredPost.author}
                      </p>
                      <p
                        className="text-muted-foreground text-xs"
                        data-testid="featured-article-date"
                      >
                        {featuredPost.date}
                      </p>
                    </div>
                  </div>
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-accent"
                    data-testid="featured-article-read-more"
                  >
                    Read More
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>

          {/* Article Categories */}
          <div
            className="flex flex-wrap justify-center gap-4 mb-12"
            data-testid="blog-filters"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "secondary"}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeFilter === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
                onClick={() => setActiveFilter(category.id)}
                data-testid={`blog-filter-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Blog Grid */}
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-testid="blog-grid"
          >
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {/* Newsletter Signup */}
          <Card className="bg-primary/5 mt-16" data-testid="blog-newsletter">
            <CardContent className="p-8 lg:p-12 text-center">
              <Bell className="text-primary text-3xl mb-4 mx-auto" />
              <h3
                className="font-serif text-2xl font-bold text-foreground mb-4"
                data-testid="blog-newsletter-title"
              >
                Never Miss a Post
              </h3>
              <p
                className="text-muted-foreground mb-6 max-w-xl mx-auto"
                data-testid="blog-newsletter-description"
              >
                Subscribe to our newsletter and get the latest articles,
                recipes, and beekeeping tips delivered to your inbox.
              </p>
              <div className="max-w-md mx-auto flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1"
                  data-testid="blog-newsletter-email-input"
                />
                <Button
                  className="bg-primary text-primary-foreground hover:bg-accent px-6 font-semibold"
                  data-testid="blog-newsletter-subscribe-button"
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
