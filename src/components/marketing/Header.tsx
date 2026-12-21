import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const TOOL_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/compare", label: "Compare" },
  { href: "/pto-calculator", label: "PTO Calculator" },
  { href: "/pto-accrual-calculator", label: "Accrual Calculator" },
  { href: "/pto-payout-calculator", label: "Payout Calculator" },
];

// Intentionally not auth-aware: checking session state here would force
// every marketing/calculator page into dynamic rendering (or ship extra
// client JS) just to decide which nav link to show. Logged-in visitors who
// click "Log in" land on a login page that redirects them straight to the
// dashboard if they already have a session.
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.webp" alt="Easy Time Off" width={240} height={80} className="h-12 w-auto" priority />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {TOOL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
          >
            Log in
          </Link>
          <ButtonLink href="/signup" size="sm">
            Sign up
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
