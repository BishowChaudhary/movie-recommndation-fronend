import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Film } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Film className="h-12 w-12" />
        </div>
        <h1 className="font-serif text-6xl font-bold tracking-tighter sm:text-8xl">404</h1>
        <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Scene Missing
        </h2>
        <p className="mt-4 max-w-[600px] text-muted-foreground">
          The Nepali film you're looking for seems to have been lost in the editing room.
          Let's get you back to the premiere.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg" className="h-12 px-8">
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-8">
            <Link href="/browse">Browse Catalog</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
