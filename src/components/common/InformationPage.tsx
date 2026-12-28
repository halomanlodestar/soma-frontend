import { PageHeader, PageBody } from "@/components/common/PageLayout";
import Link from "next/link";

type InformationSection = {
  title: string;
  body: React.ReactNode;
};

type InformationPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InformationSection[];
  aside?: React.ReactNode;
};

export function InformationPage({
  eyebrow,
  title,
  intro,
  sections,
  aside,
}: InformationPageProps) {
  return (
    <main className="site-page">
      <PageHeader eyebrow={eyebrow} title={title} description={intro} />
      <PageBody className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
        <div className="flex min-w-0 max-w-3xl flex-col gap-12 wrap-anywhere">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-heading text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl">
                {section.title}
              </h2>
              <div className="mt-4 flex flex-col gap-4 text-base leading-7 text-muted-foreground">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        {aside ? (
          <aside className="h-fit border-y border-border py-5 lg:sticky lg:top-24">
            {aside}
          </aside>
        ) : null}
      </PageBody>
    </main>
  );
}

export function InformationLinks({
  links,
}: {
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <nav aria-label="Related information" className="flex flex-col gap-2">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
        Keep reading
      </p>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
