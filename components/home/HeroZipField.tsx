"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { resolveZip3 } from "@/lib/planner/zip3";
import { ButtonLink } from "@/components/ui/ButtonLink";

// The hero's ZIP field (BLUEPRINT.md §4.9 #1): a live re-light as you type, then a plain navigation to the
// wizard with the ZIP pre-applied -- no client-side plan() call here, the wizard's own step 1 owns that.
export function HeroZipField() {
  const [digits, setDigits] = useState("");
  const router = useRouter();
  const prefix = digits.slice(0, 3);
  const resolution = useMemo(() => (prefix.length === 3 ? resolveZip3(prefix) : null), [prefix]);
  const destination = prefix.length === 3
    ? `/garage-heater-calculator?zip=${prefix}` as const
    : "/garage-heater-calculator";

  function go() {
    router.push(destination);
  }

  return (
    <div data-zip-entry className="mt-6">
      <div className="flex max-w-md gap-2">
        <input
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          placeholder="ZIP code"
          value={digits}
          onChange={(e) => setDigits(e.target.value.replace(/\D/g, "").slice(0, 5))}
          onKeyDown={(e) => e.key === "Enter" && go()}
          aria-label="ZIP code"
          className="h-14 w-32 border border-(--color-fg)/25 bg-(--color-surface) px-3 font-mono text-lg tracking-wider text-(--color-fg) placeholder:text-(--color-fg-2) focus:border-(--color-ember) focus:outline-none"
        />
        <ButtonLink href={destination} className="flex-1">
          Size my garage — 60 s
        </ButtonLink>
      </div>
      <p aria-live="polite" className="mt-2 min-h-5 font-mono text-xs text-(--color-fg-2)">
        {prefix.length === 3
          ? resolution
            ? `${resolution.station.city}, ${resolution.state} · zone ${resolution.station.zone} · design low ${resolution.station.h99}°F`
            : "That ZIP prefix isn't in our table yet — you can pick a state on the next step."
          : "Only the first three ZIP digits go to the calculator."}
      </p>
    </div>
  );
}
