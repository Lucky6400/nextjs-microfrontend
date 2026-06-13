import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { helpArticles, helpCategories } from "@/data/help-articles";

export default function HelpCenterPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = helpArticles.filter((article) => {
    const matchesCategory = category === "All" || article.category === category;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.body.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Help Center</p>
        <h1 className="text-3xl font-bold tracking-tight">How Can We Help?</h1>
        <p className="text-sm text-muted-foreground">
          Browse {helpArticles.length} articles or search for a topic.
        </p>
      </header>

      <input
        type="search"
        placeholder="Search help articles…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("All")}
          className={`rounded-full px-3 py-1 text-sm ${
            category === "All" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}
        >
          All
        </button>
        {helpCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3 py-1 text-sm ${
              category === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((article) => (
          <Card key={article.id}>
            <CardHeader
              className="cursor-pointer"
              onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
            >
              <p className="text-xs font-medium uppercase text-muted-foreground">{article.category}</p>
              <CardTitle className="text-base">{article.title}</CardTitle>
            </CardHeader>
            {expandedId === article.id ? (
              <CardContent>
                <p className="text-sm text-muted-foreground">{article.body}</p>
              </CardContent>
            ) : null}
          </Card>
        ))}
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">No articles match your search.</p>
        ) : null}
      </div>
    </section>
  );
}
