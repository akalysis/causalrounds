import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="section-card bg-card/90 px-6 py-14 text-center sm:px-8">
      <span className="eyebrow">Not found</span>
      <h1 className="mt-6 font-heading text-5xl text-foreground">
        That page does not exist
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
        Try heading back to the tracks page and launching one of the seeded
        scenarios from there.
      </p>
      <div className="mt-8">
        <Button asChild size="lg" className="rounded-full px-6">
          <Link href="/tracks">Go to tracks</Link>
        </Button>
      </div>
    </div>
  );
}
