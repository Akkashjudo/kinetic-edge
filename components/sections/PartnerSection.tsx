import Image from "next/image";
import { partners, type Partner } from "@/data/partners";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Confirmed partners only — currently Hundred, the apparel sponsor. The VALD
 * Performance partnership was removed at the client's request on 25 Sep 2026.
 *
 * Two variants: a quiet band for the homepage, and the fuller treatment for
 * /partners. Both lay out from the data, so the section reads correctly with
 * one partner or several — no empty cells.
 *
 * The supplied marks are white on transparency, so on these light grounds they
 * are shown as ink silhouettes (`brightness-0`) — a surface treatment that
 * leaves each mark's shape and proportions untouched. Heights are set per logo
 * (see data/partners.ts) so different ratios read as a set.
 *
 * Competitions are never shown here.
 */
export function PartnerSection({
  index = "08",
  variant = "strip",
  title = "The kit behind the work.",
  lead = "Kinetic Edge names who it works with. Only confirmed partners appear here.",
}: {
  index?: string;
  variant?: "strip" | "full";
  title?: string;
  lead?: string;
}) {
  if (partners.length === 0) return null;
  if (variant === "strip") return <PartnerStrip index={index} />;

  return (
    <section data-accent="performance" className="ke-section bg-paper">
      <Container>
        <Reveal>
          <SectionHeading index={index} label="Partners" title={title} lead={lead} />
        </Reveal>

        <ul
          className={cn(
            "mt-14 grid gap-px border border-line bg-line lg:mt-18",
            partners.length > 1 && "sm:grid-cols-2",
          )}
        >
          {partners.map((partner, i) => (
            <Reveal
              key={partner.name}
              as="li"
              delay={i * 0.08}
              className="flex flex-col items-center gap-8 bg-paper px-8 py-14 md:px-12 md:py-16"
            >
              <PartnerLogo partner={partner} className="h-20 md:h-24" />
              <div className="text-center">
                <p className="ke-label text-accent-ink">{partner.role}</p>
                <p className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-ink">
                  {partner.name}
                </p>
                {partner.description ? (
                  <p className="ke-body-sm mx-auto mt-4 max-w-md text-steel">
                    {partner.description}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/**
 * The homepage band.
 *
 * With several partners this is a heading on the left and a row of marks on the
 * right. With ONE it is not: `justify-between` pushed a single small logo to
 * the far edge and left a quarter of the screen empty between the two, which is
 * what the client saw as unbalanced. Below two partners the band centres
 * instead — label, heading, mark, role stacked on the axis — so it reads as a
 * composition rather than as a row missing its other half.
 *
 * It rebalances on its own as partners are added; nothing here is hardcoded to
 * the current count.
 */
function PartnerStrip({ index }: { index: string }) {
  const solo = partners.length < 2;

  return (
    <section data-accent="performance" className="ke-section-tight bg-paper">
      <Container>
        <div
          className={cn(
            "flex flex-col border-y border-line py-10 lg:py-12",
            solo
              ? "items-center gap-8 text-center"
              : "items-start gap-10 sm:flex-row sm:items-center sm:justify-between sm:gap-14",
          )}
        >
          <Reveal>
            <SectionLabel
              index={index}
              className={cn("mb-4", solo && "justify-center")}
            >
              Partners
            </SectionLabel>
            <h2
              className={cn(
                "ke-h3 text-ink",
                solo ? "max-w-[22ch]" : "max-w-[16ch]",
              )}
            >
              The kit behind the work.
            </h2>
          </Reveal>

          <Reveal delay={0.06} className={cn(!solo && "w-full sm:w-auto")}>
            <ul
              className={cn(
                "flex flex-wrap items-center",
                solo
                  ? "justify-center gap-x-7 gap-y-5"
                  : "gap-x-12 gap-y-8",
              )}
            >
              {partners.map((partner) => (
                <li
                  key={partner.name}
                  className={cn(
                    "group flex items-center",
                    solo ? "gap-5" : "gap-6",
                  )}
                >
                  <PartnerLogo
                    partner={partner}
                    className="w-auto"
                    imageClassName="opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className={cn("h-7 w-px bg-line", !solo && "hidden")}
                  />
                  <span className="ke-label text-steel">{partner.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/**
 * Height is set explicitly and width follows the intrinsic ratio, so nothing is
 * stretched — `max-h-full` + `w-auto` once collapsed this box to 0×0, which
 * also stopped lazy loading from ever firing.
 */
function PartnerLogo({
  partner,
  className,
  imageClassName,
}: {
  partner: Partner;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Image
        src={partner.logo}
        alt={`${partner.name} logo`}
        width={partner.logoWidth}
        height={partner.logoHeight}
        sizes="240px"
        className={cn("w-auto object-contain brightness-0", imageClassName)}
        style={{ height: partner.displayHeight }}
      />
    </div>
  );
}
