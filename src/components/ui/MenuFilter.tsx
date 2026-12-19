"use client";

import { animate } from "motion/mini";
import { useRef, useState } from "react";
import { filters, type Category } from "@/data/menu";

type MenuFilterProps = {
  full: boolean;
  drinks: React.ReactNode;
  food: React.ReactNode;
  pastries: React.ReactNode;
};

export default function MenuFilter({
  full,
  drinks,
  food,
  pastries,
}: MenuFilterProps) {
  const [filter, setFilter] = useState<Category | null>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLButtonElement>(null);

  function select(next: Category | null) {
    setFilter(next);
    if (
      gallery.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      animate(gallery.current, { opacity: [0.5, 1] }, { duration: 0.25 });
    }
  }

  return (
    <>
      <div
        className="filters relative flex justify-center"
        role="group"
        aria-label="Filter menu"
      >
        {full && (
          <button
            aria-pressed={!filter}
            aria-controls="gallery"
            onClick={() => select(null)}
          >
            All
          </button>
        )}
        {filters.map((category) => (
          <button
            ref={category === "Drinks" ? first : null}
            key={category}
            aria-pressed={(filter ?? (full ? null : "Drinks")) === category}
            aria-controls="gallery"
            onClick={() =>
              select(!full && filter === category ? null : category)
            }
          >
            {category}
          </button>
        ))}
        {!full && filter && (
          <button
            className="reset"
            aria-controls="gallery"
            onClick={() => {
              select(null);
              first.current?.focus();
            }}
          >
            Show all
          </button>
        )}
      </div>
      <div id="gallery" ref={gallery} aria-live="polite" aria-atomic="true">
        {(!filter || filter === "Drinks") && drinks}
        {(!filter || filter === "Food") && food}
        {filter === "Pastries" && pastries}
      </div>
    </>
  );
}
