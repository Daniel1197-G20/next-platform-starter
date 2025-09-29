import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import FAQItem from "@/components/FAQItem";
import { HelpCircle } from "lucide-react";

const faqData = [
  {
    id: "1",
    question: "What makes your honey different from store-bought honey?",
    answer: `Our honey is raw, unfiltered, and unpasteurized, which means it retains all of its natural enzymes, antioxidants, and beneficial compounds. Store-bought honey is often heavily processed, heated, and filtered, which removes many of its health benefits.

We harvest our honey using traditional methods and only strain it lightly to remove debris while preserving its natural properties.`,
    category: "products"
  },
  {
    id: "2",
    question: "How long does your honey stay fresh?",
    answer: `Properly stored honey never spoils! Honey found in ancient Egyptian tombs was still edible after thousands of years. Our honey will maintain its quality indefinitely when stored in a cool, dry place away from direct sunlight.

You may notice crystallization over time, which is completely natural and actually indicates pure, raw honey. Simply warm the jar gently in warm water to return it to its liquid state.`,
    category: "products"
  },
  {
    id: "3",
    question: "Do you offer bulk or wholesale pricing?",
    answer: `Yes! We offer wholesale pricing for orders of 12+ jars and special pricing for retailers, restaurants, and cafes. We also provide custom labeling services for private label products.

Contact us at Godisfaithfulstore@gmail.com for detailed pricing and minimum order requirements.`,
    category: "products"
  },
  {
    id: "4",
    question: "What are your shipping options and costs?",
    answer: `We offer several shipping options:

• Standard Shipping (5-7 business days): $8.99
• Express Shipping (2-3 business days): $15.99
• Overnight Shipping (1 business day): $29.99
• Free shipping on orders over $75

We ship Monday through Wednesday to ensure your honey doesn't sit in hot trucks over weekends.`,
    category: "shipping"
  },
  {
    id: "5",
    question: "Do you use pesticides or chemicals in your beekeeping?",
    answer: `Absolutely not! We practice completely natural beekeeping methods. We never use pesticides, antibiotics, or synthetic chemicals in our hives. Our approach focuses on supporting the bees' natural immunity through proper nutrition, hive management, and selecting naturally strong bee stock. This results in healthier bees and purer honey.`,
    category: "beekeeping"
  },
  {
    id: "6",
    question: "How do you ensure your beekeeping practices are sustainable?",
    answer: `We follow regenerative agriculture principles that actually improve the environment. Our practices include: never overharvesting honey (we leave plenty for the bees), maintaining diverse wildflower habitats, rotating hive locations to prevent overforaging, supporting native pollinator species, and working with local farmers to plant bee-friendly crops without chemicals.`,
    category: "beekeeping"
  },
  {
    id: "7",
    question: "Is your honey safe for infants and children?",
    answer: `Important: Honey should never be given to infants under 12 months of age due to the risk of botulism. This applies to all honey, including ours.

For children over 12 months, our raw honey is perfectly safe and offers many health benefits. Many parents choose our honey as a natural alternative to processed sugars for their children's diet.`,
    category: "products"
  }
];

const categories = [
  { id: "all", name: "All Questions" },
  { id: "products", name: "Products" },
  { id: "shipping", name: "Shipping" },
  { id: "beekeeping", name: "Beekeeping" },
  { id: "general", name: "General" }
];

export default function FAQ() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredFAQs =
    activeFilter === "all"
      ? faqData
      : faqData.filter((faq) => faq.category === activeFilter);

  return (
    <div data-testid="faq-page">
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16" data-testid="faq-header">
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6"
              data-testid="faq-title"
            >
              Frequently Asked Questions
            </h1>
            <p
              className="text-muted-foreground text-xl"
              data-testid="faq-description"
            >
              Find answers to common questions about our honey, products, and
              beekeeping practices.
            </p>
          </div>

          {/* FAQ Categories */}
          <div
            className="flex flex-wrap justify-center gap-4 mb-12"
            data-testid="faq-filters"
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
                data-testid={`faq-filter-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4" data-testid="faq-list">
            {filteredFAQs.map((faq) => (
              <FAQItem
                key={faq.id}
                id={faq.id}
                question={faq.question}
                answer={faq.answer}
                category={faq.category}
              />
            ))}
          </div>

          {/* Still Have Questions */}
          <Card className="bg-primary/5 mt-12" data-testid="faq-contact-cta">
            <CardContent className="p-8 text-center">
              <HelpCircle className="text-primary text-3xl mb-4 mx-auto" />
              <h3
                className="font-serif text-2xl font-bold text-foreground mb-4"
                data-testid="faq-contact-title"
              >
                Still Have Questions?
              </h3>
              <p
                className="text-muted-foreground mb-6"
                data-testid="faq-contact-description"
              >
                Couldn't find what you were looking for? We're here to help!
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-accent px-8 py-3 font-semibold" data-testid="faq-contact-button">
                Contact Us
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
