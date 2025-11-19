"use client";

import { useState } from "react";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Variant } from "@/utils/admin";
import {
  BlogPost,
  Content,
  Deck,
  Image as DbImage,
  Quiz,
  RehabPlan,
} from "@prisma/client";
import { Trash2Icon, FilePenLineIcon, Share } from "lucide-react";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FullBlogPost,
  FullContent,
  FullDeck,
  FullQuiz,
  FullRehabPlan,
} from "@/db/types";
import { ConfirmationModal } from "@/components/Modal/ConfirmationModal";
import { SpinnerModal } from "@/components/Modal/SpinnerModal";
import { deleteQuiz } from "@/db/Quiz";
import { deleteBlogPost } from "@/db/Blog";
import { deleteDeck } from "@/db/Flashcard";

interface AdminSearchPageItemProps {
  item: FullContent;
  variant: Variant;
  extraData: any;
}

interface AdminSearchPageBlogProps extends AdminSearchPageItemProps {
  variant: "blog";
  extraData: FullBlogPost;
}

interface AdminSearchPageRehabProtocolProps extends AdminSearchPageItemProps {
  variant: "rehab-protocol";
  extraData: FullRehabPlan;
}

interface AdminSearchPageQuizProps extends AdminSearchPageItemProps {
  variant: "quiz";
  extraData: FullQuiz;
}

interface AdminSearchPageFlashCardProps extends AdminSearchPageItemProps {
  variant: "flash-card";
  extraData: FullDeck;
}

type AdminSearchPageItemPropsType =
  | AdminSearchPageBlogProps
  | AdminSearchPageRehabProtocolProps
  | AdminSearchPageQuizProps
  | AdminSearchPageFlashCardProps;

export const AdminSearchPageItem = (props: AdminSearchPageItemPropsType) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    setOpen(true);
  };

  return (
    <div className="flex h-[137px] items-center gap-4">
      <SpinnerModal isOpen={loading} />
      <ConfirmationModal
        isOpen={open}
        index={0}
        onChoose={async (choice, index) => {
          setOpen(false);
          if (choice) {
            setLoading(true);
            if (props.variant === "flash-card") {
              console.log("dsaf", props.extraData.id);
              await deleteDeck(props.extraData.id);
            } else if (props.variant === "blog") {
              await deleteBlogPost(props.extraData.id);
            } else if (props.variant === "quiz") {
              await deleteQuiz(props.extraData.id);
            }
            setLoading(false);
          }
        }}
      />
      <div className="relative aspect-[176/137] h-[137px] w-auto overflow-hidden rounded-xl">
        <Image
          src={props.item.thumbnail?.url ?? ""}
          alt={`Image for ${props.variant}: ${props.item.title}`}
          layout="fill"
          className="object-cover"
        />
      </div>
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col justify-center gap-1">
          <p
            className={`w-fit rounded px-4 py-1 text-white ${props.item.published ? "bg-green-500 " : "bg-blue-300"}`}
          >
            {props.item.published ? "Live" : "Draft"}
          </p>
          <Link href={`/${props.variant}`}>
            <HeadingFive>{props.item.title}</HeadingFive>
          </Link>
          {props.variant === "flash-card" && (
            <Paragraph textColor="text-black-400" textSize="text-sm">
              {/* {(props.extraData as Deck & { cards: any[] }).cards.length}{" "} */}
              questions
            </Paragraph>
          )}
          {props.variant === "quiz" && (
            <Paragraph textColor="text-black-400" textSize="text-sm">
              {
                (props.extraData as Quiz & { questions: any[] }).questions
                  .length
              }{" "}
              questions
            </Paragraph>
          )}
          {props.variant === "rehab-protocol" && (
            <Paragraph textColor="text-black-400" textSize="text-sm">
              {
                (props.extraData as RehabPlan & { protocols: any[] }).protocols
                  .length
              }{" "}
              protocols
            </Paragraph>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(
                `${window.location.host}/flash-card/${props.item.slug}`,
              );
            }}
            round={true}
            variant="orange-ghost"
            extraClasses={["!py-3 !px-3"]}
          >
            <Share />
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            round={true}
            variant="purple-ghost"
            extraClasses={["!py-3 !px-3"]}
          >
            <Trash2Icon />
          </Button>
          <Button
            type="link"
            href={`/admin/${props.variant}/edit/${props.extraData.id}`}
            round={true}
            variant="purple"
            extraClasses={["!py-3 !px-3"]}
          >
            <FilePenLineIcon />
          </Button>
        </div>
      </div>
    </div>
  );
};
