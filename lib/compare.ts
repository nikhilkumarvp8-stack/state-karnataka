// Addresses for the Compare page:
//   /compare            pick two constituencies
//   /compare/sira       the first is chosen
//   /compare/sira/ron   Sira and Ron side by side
// Only the 224 known slugs are accepted (the same allow-list as /explore/ron),
// and a constituency can't be compared with itself.
import { findBySlug, type ConstituencyLink } from "./constituencies";

// Only the slugs are needed
type WithSlug = Pick<ConstituencyLink, "slug">;
export function comparePath(a?: WithSlug, b?: WithSlug): string {
  if (a && b) return `/compare/${a.slug}/${b.slug}`;
  const one = a ?? b;
  return one ? `/compare/${one.slug}` : "/compare";
}

// Both slugs known and different, or nothing
export function findPair(a: string, b: string): [ConstituencyLink, ConstituencyLink] | null {
  const first = findBySlug(a);
  const second = findBySlug(b);
  if (!first || !second || first.ac_no === second.ac_no) return null;
  return [first, second];
}
