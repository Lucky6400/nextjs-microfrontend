import { Card, CardContent } from "@repo/ui";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Content Microfrontend</p>
        <h1 className="text-3xl font-bold tracking-tight">About Meridian</h1>
        <p className="text-sm text-muted-foreground">
          Served from the <strong>content</strong> remote on port 3007.
        </p>
      </header>

      <Card>
        <CardContent className="space-y-4 pt-6 text-muted-foreground">
          <p>
            Founded in 2012, Meridian began as a small design studio in Seattle with a simple belief: everyday
            objects should be beautiful, durable, and responsibly made. What started as a curated collection of
            home goods has grown into a nationwide brand with twelve retail locations and a thriving online store.
          </p>
          <p>
            We partner directly with artisans and manufacturers who share our commitment to fair labor practices
            and sustainable materials. Every product in our catalog passes a rigorous quality review before it
            reaches your doorstep or our store shelves.
          </p>
          <p>
            Meridian is more than a retailer—we are a community of people who care about how they live. From our
            loyalty program to our in-store workshops, we create experiences that inspire mindful consumption
            without sacrificing style or comfort.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
