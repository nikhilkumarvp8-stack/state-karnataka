"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import ConstituencySearch from "./ConstituencySearch";
import { useI18n } from "./I18nProvider";
import { findByNumber, findBySlug, placeName, type ConstituencyLink } from "@/lib/constituencies";
import { comparePath } from "@/lib/compare";
import { localePath } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";

// The two search boxes on the Compare page. Choosing a constituency changes the
// address (/compare/sira, then /compare/sira/ron), so every comparison has its
// own link. The current choices are read back from the address.
export default function ComparePicker() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const params = useParams<{ a?: string; b?: string }>();
  // Unknown slugs simply count as "not chosen" (the page shows "not found")
  const first = params.a ? findBySlug(params.a) : undefined;
  const second = params.b ? findBySlug(params.b) : undefined;
  const [message, setMessage] = useState("");

  const choose = useCallback(
    (side: 0 | 1, acNo: number) => {
      const picked = findByNumber(acNo);
      if (!picked) return;
      const other = side === 0 ? second : first;
      if (other && other.ac_no === picked.ac_no) {
        setMessage(format(t.compare.sameTwice, { name: placeName(picked, locale) }));
        return;
      }
      setMessage("");
      const [a, b] = side === 0 ? [picked, second] : [first ?? undefined, picked];
      router.push(localePath(locale, comparePath(a, b)), { scroll: false });
    },
    [first, second, locale, router, t],
  );
  const chooseFirst = useCallback((acNo: number) => choose(0, acNo), [choose]);
  const chooseSecond = useCallback((acNo: number) => choose(1, acNo), [choose]);

  const chosen = (c: ConstituencyLink | undefined) => (
    <p className="mt-2 text-sm text-ink/75">
      {c ? format(t.compare.chosen, { name: placeName(c, locale), number: c.ac_no }) : t.compare.notChosen}
    </p>
  );

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <ConstituencySearch
            compact
            pinSearch={false}
            label={t.compare.firstLabel}
            hint={t.compare.pickerHint}
            placeholder={t.compare.pickerPlaceholder}
            selectedId={first?.ac_no ?? null}
            onChoose={chooseFirst}
          />
          {chosen(first)}
        </div>
        <div>
          <ConstituencySearch
            compact
            pinSearch={false}
            label={t.compare.secondLabel}
            hint={t.compare.pickerHint}
            placeholder={t.compare.pickerPlaceholder}
            selectedId={second?.ac_no ?? null}
            onChoose={chooseSecond}
          />
          {chosen(second)}
        </div>
      </div>
      {/* Read out by screen readers when it appears */}
      <p role="status" className="mt-3 min-h-5 text-sm font-semibold text-brand-red">
        {message}
      </p>
      {first && second && (
        <p className="mt-1 text-sm">
          <Link
            href={localePath(locale, comparePath(second, first))}
            scroll={false}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-1.5 font-semibold transition-colors hover:bg-brand-gold/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            <span aria-hidden="true">⇄</span> {t.compare.swap}
          </Link>
        </p>
      )}
    </div>
  );
}
