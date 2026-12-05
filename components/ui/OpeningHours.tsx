import { cn } from "@/lib/utils";

export interface HoursSlot {
  days: string;
  /** One entry per window. Both centres run a split day. */
  times: readonly string[];
}

/**
 * Opening hours, rendered the same way in the footer, on /contact and in the
 * location section.
 *
 * Both centres close in the middle of the day, so a slot carries a LIST of
 * windows rather than one string. Printing the day label twice — once per
 * window — reads as two separate rules rather than one split day, and it
 * collided on the React key as well.
 *
 * Hours are per centre: `site.hours` is Centre 01, `site.hoursRehab` is
 * Centre 02. Never show one centre's hours under the other's address.
 */
export function OpeningHours({
  slots,
  tone = "light",
  className,
}: {
  slots: readonly HoursSlot[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <dl className={cn("space-y-3", className)}>
      {slots.map((slot) => (
        <div
          key={slot.days}
          className="flex items-baseline justify-between gap-4"
        >
          <dt className={cn("ke-body-sm shrink-0", dark ? "text-steel-400" : "text-steel")}>
            {slot.days}
          </dt>
          <dd className="flex shrink-0 flex-col items-end gap-1">
            {slot.times.map((time) => (
              <span
                key={time}
                className={cn(
                  "font-mono tabular-nums tracking-tight",
                  dark ? "text-[0.8125rem] text-white/80" : "text-[0.875rem] text-ink",
                )}
              >
                {time}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
