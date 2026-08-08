"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Item {
  label: string;
  content: React.ReactNode;
}

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border-subtle">
      {items.map((item, i) => (
        <div key={item.label}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-white"
          >
            {item.label}
            <ChevronDown
              size={15}
              className={cn("text-text-muted transition-transform", open === i && "rotate-180")}
            />
          </button>
          {open === i && (
            <div className="pb-3 text-sm text-text-secondary">{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}
