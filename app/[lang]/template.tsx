/// <reference types="react/experimental" />
import { ViewTransition, type ReactNode } from "react";

// A short fade between pages. A "template" is made afresh each time you move to
// another part of the site (Home, Explore, Insights…), which is when the fade
// plays. Moving between constituencies stays inside Explore, so the map never
// fades. The look is in globals.css (".page"); browsers without this feature,
// and people who ask for less motion, simply get the new page straight away.
export default function PageTemplate({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
