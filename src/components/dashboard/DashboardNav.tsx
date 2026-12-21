import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { signOut } from "@/lib/auth-actions";
import { getCurrentUser } from "@/lib/auth";
import { getMembership } from "@/lib/pto/queries";

const BASE_LINKS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/requests", label: "Requests" },
  { href: "/dashboard/calendar", label: "Calendar" },
  { href: "/dashboard/future", label: "Future PTO" },
  { href: "/dashboard/activity", label: "Activity" },
  { href: "/dashboard/settings", label: "Settings" },
  { href: "/dashboard/billing", label: "Billing" },
];

export async function DashboardNav() {
  const user = await getCurrentUser();
  const membership = user ? await getMembership(user.id) : null;
  const isAdmin = membership?.role === "OWNER" || membership?.role === "ADMIN";
  const links = isAdmin ? [...BASE_LINKS, { href: "/dashboard/team", label: "Team" }] : BASE_LINKS;

  return (
    <header className="border-b border-ink-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href={membership ? "/dashboard" : "/dashboard/onboarding"} className="flex items-center">
          <Image src="/logo.webp" alt="Easy Time Off" width={240} height={80} className="h-8 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-ink-600 hover:text-ink-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={signOut}>
          <button type="submit" className="text-sm font-medium text-ink-500 hover:text-ink-900">
            Log out
          </button>
        </form>
      </Container>
      <div className="border-t border-ink-100 md:hidden">
        <Container className="flex gap-4 overflow-x-auto py-2 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap font-medium text-ink-600">
              {link.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
