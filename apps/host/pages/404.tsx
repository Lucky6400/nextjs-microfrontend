import Head from "next/head";
import Link from "next/link";
import { buttonVariants, cn } from "@repo/ui";

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>Page Not Found | Meridian</title>
      </Head>
      <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          The page you are looking for does not exist or may have moved to another microfrontend
          route.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cn(buttonVariants())}>
            Go home
          </Link>
          <Link href="/help" className={cn(buttonVariants({ variant: "outline" }))}>
            Get help
          </Link>
        </div>
      </div>
    </>
  );
}
