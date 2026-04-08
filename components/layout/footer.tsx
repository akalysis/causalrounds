import Link from "next/link";

const footerLinks = [
  { href: "/tracks", label: "Learning tracks" },
  { href: "/about", label: "About the project" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-card/70">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
        <div className="space-y-3">
          <p className="font-heading text-2xl text-foreground">CausalRounds</p>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            An interactive teaching platform for statistics in health research.
            The MVP uses seeded teaching scenarios, local browser progress, and a
            Next.js architecture that is ready for Git-based Vercel deployments.
          </p>
        </div>

        <div className="grid gap-2 text-sm text-muted-foreground">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <p className="pt-4 text-xs uppercase tracking-[0.24em] text-muted-foreground/80">
            Built for teaching, demos, and supervision
          </p>
        </div>
      </div>
    </footer>
  );
}

