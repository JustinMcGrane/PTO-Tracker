import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SidebarCta } from "@/components/marketing/SidebarCta";

export function ArticleLayout({ children }: { children: ReactNode }) {
  return (
    <Container className="py-12 sm:py-16">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-12">
        <article className="mx-auto max-w-2xl lg:mx-0">{children}</article>
        <aside className="mt-12 lg:sticky lg:top-24 lg:mt-0">
          <SidebarCta />
        </aside>
      </div>
    </Container>
  );
}
