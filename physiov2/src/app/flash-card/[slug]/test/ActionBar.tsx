"use client";

import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { UserDeck } from "@prisma/client";
import {
  FilesIcon,
  HistoryIcon,
  MenuIcon,
  RefreshCwIcon,
  SettingsIcon,
  ShareIcon,
} from "lucide-react";
import { useParams } from "next/navigation";

export const ActionBar = ({ deck }: { deck: UserDeck }) => {
  // const { slug, id } = useParams<{ slug: string; id: string }>();
  return (
    <div className="flex w-full flex-row items-center justify-between">
      <div className="flex flex-row items-center gap-5">
        <Button
          type="link"
          variant="purple-ghost"
          extraClasses={["flex flex-row gap-1 items-center group/history"]}
          href="spaced-repetition"
        >
          <HistoryIcon />
          <Paragraph
            textSize="text-sm"
            textColor="text-purple-500"
            extraClasses={["group-hover/history:text-white"]}
          >
            Spaced Repetition
          </Paragraph>
        </Button>
        <Button
          type="link"
          variant="purple-ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0"]}
          href="restart"
        >
          <RefreshCwIcon />
        </Button>
        <Button
          type="link"
          variant="purple-ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0"]}
          href={`settings?id=${deck.id}`}
        >
          <SettingsIcon />
        </Button>
        <Button
          type="link"
          variant="purple-ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0"]}
          href="duplicate"
        >
          <FilesIcon />
        </Button>
      </div>
      <div className="flex flex-row items-center gap-5">
        <Button
          type="button"
          variant="purple-ghost"
          extraClasses={["flex flex-row gap-1 items-center group/history"]}
          onClick={() => {}}
        >
          <ShareIcon />
          <Paragraph
            textSize="text-sm"
            textColor="text-purple-500"
            extraClasses={["group-hover/history:text-white"]}
          >
            Share
          </Paragraph>
        </Button>
        <Button
          type="button"
          variant="purple-ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0"]}
          onClick={() => {}}
        >
          <MenuIcon />
        </Button>
      </div>
    </div>
  );
};
