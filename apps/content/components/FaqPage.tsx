import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { faqCategories, faqEntries } from "@/data/faq";

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const filtered =
    activeCategory === "All"
      ? faqEntries
      : faqEntries.filter((f) => f.category === activeCategory);

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">FAQ</p>
        <h1 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h1>
        <p className="text-sm text-muted-foreground">
          Quick answers to common questions about orders, shipping, returns, and more.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("All")}
          className={`rounded-full px-3 py-1 text-sm ${
            activeCategory === "All"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          All
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-3 py-1 text-sm ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((entry) => (
          <Card key={entry.id}>
            <CardHeader className="pb-2">
              <p className="text-xs font-medium uppercase text-muted-foreground">{entry.category}</p>
              <CardTitle className="text-base">{entry.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{entry.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
