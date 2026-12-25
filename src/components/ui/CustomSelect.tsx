"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomSelectProps {
  id: string;
  labelId?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: CustomSelectOption[];
}

export function CustomSelect({
  id,
  labelId,
  value,
  onChange,
  placeholder,
  options,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    function handleMouseDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function openMenu() {
    const idx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(idx >= 0 ? idx : 0);
    setOpen(true);
  }

  function handleSelect(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
  }

  function handleTriggerKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setHighlightedIndex((prev) =>
          prev <= 0 ? options.length - 1 : prev - 1
        );
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
        handleSelect(options[highlightedIndex].value);
      }
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    }
  }

  const listboxId = `${id}-listbox`;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full bg-midnight/60 border px-3.5 py-2.5 text-sm sm:text-base text-left flex items-center justify-between gap-2 outline-none transition-colors rounded-none ${
          open
            ? "border-champagne"
            : "border-white/[0.12] hover:border-white/30 focus:border-champagne"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? "text-ice" : "text-steel"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-silver transition-transform duration-200 ${
            open ? "rotate-180 text-champagne" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="absolute left-0 right-0 top-full mt-1 z-30 w-full bg-navy border border-champagne/45 shadow-[0_18px_48px_rgba(0,0,0,0.65)] max-h-60 overflow-y-auto overscroll-contain rounded-none divide-y divide-white/[0.06]"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            return (
              <li key={opt.value || "__empty__"} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors rounded-none ${
                    isSelected
                      ? "bg-midnight text-champagne-light"
                      : isHighlighted
                      ? "bg-midnight/70 text-ice"
                      : "text-platinum hover:bg-midnight/70 hover:text-ice"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    {opt.meta && (
                      <span
                        className={`font-mono text-[10px] tracking-[0.1em] ${
                          isSelected ? "text-champagne" : "text-steel"
                        }`}
                      >
                        {opt.meta}
                      </span>
                    )}
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 text-champagne"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
