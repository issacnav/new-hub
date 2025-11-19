"use client";

import { useState } from "react";
import { AdminVerified } from "@/components/Icons/AdminVerified";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { QuizModal } from "@/components/Layout/Modal/QuizModal/QuizModal";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils/className";
import { VariantProps, cva } from "class-variance-authority";
import { usePathname } from "next/navigation";
import { FullImage } from "@/db/types";

const searchCardBase = ["rounded-3xl p-6 flex flex-col gap-4 relative"];

export const searchCardVariants = cva(cn(searchCardBase), {
  variants: {
    variant: {
      default: "bg-white",
      black: "bg-black-500",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface SearchCardProps {
  variant?: VariantProps<typeof searchCardVariants>["variant"];
  children: React.ReactNode;
  title: string;
  thumbnail?: FullImage | null;
  adminVerified?: boolean;
  href: string;
  slug?: string;
  questionsLength?: number;
  extraClasses?: string[];
}

export const SearchCard = ({
  title,
  thumbnail,
  adminVerified = false,
  variant = "default",
  href,
  slug,
  questionsLength,
  children,
  extraClasses = [],
}: SearchCardProps) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={cn(searchCardVariants({ variant }), ...extraClasses)}>
      {pathname.includes("quiz") && (
        <QuizModal
          isOpen={open}
          slug={slug || ""}
          questionsLength={questionsLength || 0}
          Close={() => {
            setOpen(false);
          }}
        />
      )}
      {thumbnail ? (
        <div className="relative aspect-[542/299] h-auto w-full overflow-hidden rounded-xl">
          <Image
            src={thumbnail.url}
            layout="fill"
            className="object-cover"
            alt={`Thumnail for blog: ${title}`}
          />
        </div>
      ) : null}
      {pathname.includes("quiz") ? (
        <div
          className="mt-2 flex cursor-pointer flex-row items-center justify-between"
          onClick={() => {
            setOpen(true);
          }}
        >
          <Paragraph textSize="text-base" textColor="text-black-500">
            {title}
          </Paragraph>
          {adminVerified ? (
            <div className="hidden flex-row items-center justify-end gap-2 lg:flex">
              <AdminVerified />
              <Paragraph textSize="text-sm" extraClasses={["text-blue-500"]}>
                Admin Verified
              </Paragraph>
            </div>
          ) : null}
        </div>
      ) : (
        <Link
          href={href}
          className="mt-2 flex cursor-pointer flex-row items-center justify-between"
        >
          <Paragraph textSize="text-base" textColor="text-black-500">
            {title}
          </Paragraph>
          {adminVerified ? (
            <div className="hidden flex-row items-center justify-end gap-2 lg:flex">
              <AdminVerified />
              <Paragraph textSize="text-sm" extraClasses={["text-blue-500"]}>
                Admin Verified
              </Paragraph>
            </div>
          ) : null}
        </Link>
      )}
      {children}
      {adminVerified ? (
        <div className="flex flex-row items-center justify-start gap-2 lg:hidden">
          <AdminVerified />
          <Paragraph textSize="text-sm" extraClasses={["text-blue-500"]}>
            Admin Verified
          </Paragraph>
        </div>
      ) : null}
    </div>
  );
};
