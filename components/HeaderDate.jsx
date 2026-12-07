"use client";

import { useEffect, useState } from "react";

// Shows today's date in the header top bar (e.g. "Sat, Dec 5, 2026").
// Rendered on the client so the date is always current, even on cached pages.
export default function HeaderDate() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    setLabel(fmt());
    const id = setInterval(() => setLabel(fmt()), 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="jp-topbar-date">
      <i className="fa-regular fa-calendar-days" aria-hidden="true"></i>
      <time suppressHydrationWarning>{label || "\u00a0"}</time>
    </span>
  );
}
