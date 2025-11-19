"use client";

import { cn } from "@/utils/className";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

interface SearchBarProps {
  extraClasses?: string[];
  onChange?: (value: string) => void;
}

export const SearchBar = ({ extraClasses = [], onChange }: SearchBarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") || "");

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "") {
        params.delete(name);
      } else {
        params.set(name, value);
      }

      return params.toString();
    },
    [searchParams],
  );

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const searchTerm = event.target.value;
      router.push(pathname + "?" + createQueryString("q", searchTerm));
    },
    [router, pathname, createQueryString],
  );

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    handleInputChange(event);
  };

  return (
    <div
      className={cn(
        ..."flex w-full flex-row items-center justify-start gap-2 rounded-2xl border-[1px] border-black-200 bg-white p-2".split(
          " ",
        ),
        ...extraClasses,
      )}
    >
      <Search className="ml-4 text-purple-500" />
      <input
        type="text"
        value={value}
        onChange={handleInput}
        placeholder="Search for anything"
        className="h-14 w-full border-none text-[20px] placeholder-black-300 outline-none"
      />
    </div>
  );
};
