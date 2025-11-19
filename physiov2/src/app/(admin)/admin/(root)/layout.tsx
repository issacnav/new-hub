import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { ActiveLink } from "@/components/Navigation/ActiveLink";
import {
  BlendIcon,
  BookIcon,
  Grid2X2Icon,
  MessageCircle,
  MessageCircleIcon,
} from "lucide-react";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const baseClass =
    "flex gap-3 items-center text-white rounded-2xl bg-transparent w-full p-4 transition-colors";
  const activeClass = "bg-blue-700";
  return (
    <div className="flex h-fit min-h-full bg-black-100">
      <div className="w-[315px] bg-purple-500">
        <div className="flex w-full items-center justify-center gap-1 pt-4">
          <Image
            src="/images/white_icon.svg"
            width={32}
            height={32}
            className="object-cover"
            alt="white icon"
          />
          <HeadingFive extraClasses={["text-white"]}>PhysioHub</HeadingFive>
        </div>
        <ul className="w=full h-fit p-4">
          <li className="flex h-fit w-full">
            <ActiveLink
              href="/admin/blog"
              baseClass={baseClass}
              activeClass={activeClass}
            >
              <BookIcon className="h-[13px] w-auto" />
              Blogs
            </ActiveLink>
          </li>
          <li className="flex h-fit w-full">
            <ActiveLink
              href="/admin/rehab-protocol"
              baseClass={baseClass}
              activeClass={activeClass}
            >
              <Grid2X2Icon className="h-[13px] w-auto" />
              Rehab Protocols
            </ActiveLink>
          </li>
          <li className="flex h-fit w-full">
            <ActiveLink
              href="/admin/quiz"
              baseClass={baseClass}
              activeClass={activeClass}
            >
              <MessageCircleIcon className="h-[13px] w-auto scale-x-[-1]" />
              Quiz
            </ActiveLink>
          </li>
          <li className="flex h-fit w-full">
            <ActiveLink
              href="/admin/flash-card"
              baseClass={baseClass}
              activeClass={activeClass}
            >
              <BlendIcon className="h-[13px] w-auto" />
              Flashcards
            </ActiveLink>
          </li>
        </ul>
      </div>
      <div className="w-full p-8">{children}</div>
    </div>
  );
}
