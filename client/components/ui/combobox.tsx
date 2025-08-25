import React, { useState, useMemo } from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export type ComboboxOption = { value: string; label: string };

export const Combobox: React.FC<{
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}> = ({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder,
  emptyText = "No options",
  className = "",
}) => {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  );

  return (
    <div className={`w-full ${className}`}>
      <input
        className="w-full border rounded px-2 py-1"
        placeholder={searchPlaceholder || placeholder || "Search..."}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="mt-1 max-h-40 overflow-auto border rounded bg-white w-full">
        {filtered.length === 0 ? (
          <div className="p-2 text-sm text-gray-500">{emptyText}</div>
        ) : (
          filtered.map((opt) => (
            <div
              key={opt.value}
              className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${value === opt.value ? "bg-indigo-50" : ""}`}
              onClick={() => onValueChange && onValueChange(opt.value)}
            >
              {opt.label}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Combobox;
