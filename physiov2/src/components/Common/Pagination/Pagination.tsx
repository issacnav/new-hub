"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface PaginationProps {
  pageNumber: number;
  perPageNumber: number;
  totalResults: number;
}

export const Pagination = ({
  pageNumber,
  perPageNumber,
  totalResults,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalResults / perPageNumber);
  const canPrev = totalPages > 0 && pageNumber > 1;
  const canNext = totalPages > 0 && pageNumber < totalPages;

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams],
  );
  return (
    <div>
      {canPrev && (
        <Link
          href={pathname + "?" + createQueryString("page", `${pageNumber - 1}`)}
        >
          Prev
        </Link>
      )}
      {canNext && (
        <Link
          href={pathname + "?" + createQueryString("page", `${pageNumber + 1}`)}
        >
          Next
        </Link>
      )}
    </div>
  );
};
