"use client";

import React from "react";
import TabButton from "./TabButton";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/Native/Button/Button";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function DashboardSidebar() {
  const pathname = usePathname();

  let myDashboardActive = pathname.startsWith("/dashboard/my-dashboard");
  let myQuizActive = pathname.startsWith("/dashboard/my-quiz");
  let myFlashCardsActive = pathname.startsWith("dashboard/my-flashcards");
  let blogActive = pathname.startsWith("/dashboard/blogs");
  let settingActive = pathname.startsWith("/dashboard/settings");

  return (
    <div className="flex w-[280px] min-w-[280px] max-w-[280px] flex-col bg-white">
      <div className="relative flex flex-col items-center justify-center gap-2 py-[38px] pb-[18px]">
        <Image
          alt="Sarthak"
          src={"/images/sarthak.svg"}
          width={96}
          height={96}
        />
        <div className="absolute -bottom-2 text-xl font-bold text-black-500">
          Sarthak
        </div>
      </div>
      <div className="mt-8 flex border-b border-t border-black-200 px-[21px] py-[31px]">
        <div className="flex w-1/2 flex-col items-center justify-center border-r border-black-200 py-[18px]">
          <div className="text-sm text-black-300 ">Points</div>

          <div className="text-[28px] font-bold text-black-500">162</div>
        </div>

        <div className="flex w-1/2 flex-col items-center justify-center py-[18px]">
          <div className="text-sm text-black-300 ">Current Streak</div>

          <div className="text-[28px] font-bold text-black-500">42</div>
        </div>
      </div>

      <div className="flex flex-col px-4 py-6 text-base text-black-400">
        <TabButton active={myDashboardActive} href="/dashboard/my-dashboard">
          <Image width={24} height={24} src="/icons/home.svg" alt={""} />
          <span>My Dashboard</span>
        </TabButton>

        <TabButton href="/dashboard/my-quiz" active={myQuizActive}>
          <Image width={24} height={24} src="/icons/chat.svg" alt={""} />
          <span>My Quiz</span>
        </TabButton>

        <TabButton href="/dashboard/my-flashcards" active={myFlashCardsActive}>
          <Image
            width={24}
            height={24}
            src="/icons/small-screen.svg"
            alt={""}
          />
          <span>My flashcards</span>
        </TabButton>

        <TabButton href="/dashboard/blogs" active={blogActive}>
          <Image width={24} height={24} src="/icons/megaphone.svg" alt={""} />
          <span>Blogs</span>
        </TabButton>

        <TabButton href="/dashboard/settings" active={settingActive}>
          <Image width={24} height={24} src="/icons/setting.svg" alt={""} />
          <span>Settings</span>
        </TabButton>
      </div>

      <div className="flex flex-col px-[52px] py-6">
        <Button type="button" onClick={() => {}} variant={"purple-ghost"}>
          <PlusCircle className="h-4 w-4" />
          Create Flashcard
        </Button>
      </div>
    </div>
  );
}
