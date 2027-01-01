import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Calculators",
    links: [
      { href: "/pto-calculator", label: "PTO Calculator" },
      { href: "/pto-accrual-calculator", label: "PTO Accrual Calculator" },
      { href: "/pto-payout-calculator", label: "PTO Payout Calculator" },
      { href: "/working-days-calculator", label: "Working Days Calculator" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/how-to-calculate-pto", label: "How to Calculate PTO" },
      { href: "/pto-accrual", label: "How PTO Accrual Works" },
      { href: "/pto-hours-to-days", label: "PTO Hours to Days" },
      { href: "/public-holidays-2027", label: "2027 Public Holidays" },
    ],
  },
  {
    title: "Product",
    links: [
      { href: "/pto-tracker", label: "Why Easy Time Off" },
      { href: "/demo", label: "Approval demo" },
      { href: "/pto-tracker-template", label: "Excel PTO tracker" },
      { href: "/pricing", label: "Pricing" },
      { href: "/compare", label: "Compare" },
      { href: "/timetastic-alternative", label: "Timetastic alternative" },
      { href: "/vacation-tracker-alternative", label: "Vacation Tracker alternative" },
      { href: "/signup", label: "Sign up" },
      { href: "/login", label: "Log in" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Image src="/logo.webp" alt="Easy Time Off" width={240} height={80} className="h-7 w-auto" />
          <p className="mt-2 max-w-xs text-sm text-ink-600">
            Know exactly how much PTO every employee has — today and on any future date.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold text-ink-900">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-600 hover:text-ink-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <Container className="border-t border-ink-200 py-6">
        <p className="text-xs text-ink-500">
          © {new Date().getFullYear()} Easy Time Off. Calculators are provided for informational
          purposes only and are not legal, financial, or HR advice.
        </p>
      </Container>
    </footer>
  );
}
