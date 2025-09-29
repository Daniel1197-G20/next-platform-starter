import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function FAQItem({ question, answer, category, id }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="bg-background border-border" data-testid={`faq-item-${id}`}>
      <div className="px-6 pt-6">
        <Badge className="mb-2 text-xs font-medium">{category}</Badge>
      </div>
      <Button
        variant="ghost"
        className="w-full text-left px-6 py-4 flex items-center justify-between focus:outline-none hover:bg-transparent"
        onClick={() => setIsOpen(!isOpen)}
        data-testid={`faq-toggle-${id}`}
      >
        <h3 className="font-semibold text-lg text-foreground pr-4">
          {question}
        </h3>
        <div className="text-primary text-xl transition-transform duration-200">
          {isOpen ? <Minus /> : <Plus />}
        </div>
      </Button>
      {isOpen && (
        <div className="px-6 pb-6" data-testid={`faq-content-${id}`}>
          <div
            className="text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: answer }}
          />
        </div>
      )}
    </Card>
  );
}
