import React, { useState, useMemo } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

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
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Enhanced filtering - shows more results as you type
  const filtered = useMemo(() => {
    if (!query) return options.slice(0, 5); // Show first 5 when no query
    
    const searchTerm = query.toLowerCase();
    const exactMatches = options.filter(option => 
      option.label.toLowerCase().includes(searchTerm)
    );
    
    const partialMatches = options.filter(option => 
      option.label.toLowerCase().split(' ').some(word => 
        word.startsWith(searchTerm)
      )
    );
    
    const containsMatches = options.filter(option => 
      option.label.toLowerCase().includes(searchTerm) && 
      !exactMatches.includes(option) && 
      !partialMatches.includes(option)
    );
    
    // Combine and deduplicate results
    const allMatches = [...exactMatches, ...partialMatches, ...containsMatches];
    const uniqueMatches = allMatches.filter((item, index, self) => 
      index === self.findIndex(t => t.value === item.value)
    );
    
    return uniqueMatches.slice(0, 10); // Show up to 10 results
  }, [options, query]);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between bg-gray-800 border-gray-600 text-gray-100 hover:bg-gray-700",
            className
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 text-gray-400" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-gray-800 border-gray-600" align="start">
        <Command className="bg-gray-800">
          <div className="flex items-center border-b border-gray-600 px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-gray-400" />
            <CommandInput 
              placeholder={searchPlaceholder || "Search courses..."} 
              className="text-gray-100 placeholder:text-gray-500 border-none bg-transparent focus:ring-0"
              value={query}
              onValueChange={setQuery}
            />
          </div>
          <CommandList className="max-h-60">
            <CommandEmpty className="text-gray-400 py-6 text-center">
              {emptyText}
            </CommandEmpty>
            <CommandGroup>
              {filtered.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={() => {
                    onValueChange?.(option.value);
                    setOpen(false);
                    setQuery("");
                  }}
                  className="text-gray-100 hover:bg-gray-700 focus:bg-gray-700 cursor-pointer"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option.value ? "opacity-100 text-indigo-400" : "opacity-0"
                    )}
                  />
                  <span className="flex-1">{option.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            {query && filtered.length > 0 && (
              <div className="border-t border-gray-600 p-2">
                <p className="text-xs text-gray-400 text-center">
                  Showing {filtered.length} of {options.length} courses
                </p>
              </div>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default Combobox;
