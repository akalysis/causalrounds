import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tracks", label: "Tracks" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1f5d62,#89ada8)] text-sm font-semibold text-white shadow-[0_12px_28px_rgba(31,93,98,0.18)] transition-transform group-hover:-translate-y-0.5">
              CR
            </div>
            <div>
              <div className="font-heading text-xl leading-none text-foreground">
                CausalRounds
              </div>
              <div className="text-sm text-muted-foreground">
                Statistics for health research
              </div>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-border/70 bg-white/70 p-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="lg" className="rounded-full px-5">
          <Link href="/tracks">
            Start learning
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </header>
  );
}

