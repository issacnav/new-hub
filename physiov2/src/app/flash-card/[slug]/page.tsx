import React from "react";
import db from "@/db";
import { redirect } from "next/navigation";
import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { validateSession } from "@/db/User/actions";
import {
  getUserDeckInstance,
  getNextCardFromDeckStoreOrder,
  getAllUserDecks,
} from "@/db/UserDeck";
import { Button } from "@/components/Native/Button/Button";
import { findDeckBySlug } from "@/db/Deck";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { FlashCardNav } from "@/components/Navigation/FlashCardNav";
import { calculateConfidence } from "@/utils/deck";
import { getFirstDeck } from "@/db/actions/deck.actions";

export default async function Page({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const user = await validateSession();
  if (!user) {
    return redirect(`/sign-in?next=/flash-card/${encodeURIComponent(slug)}`);
  }

  const slugToUse = decodeURIComponent(slug);
  const allUserDecks = await getAllUserDecks(user.id, slugToUse);
  const deck = await getFirstDeck({ content: { slug: slugToUse } });

  if (!deck) {
    return (
      <ContainedWidthSection>
        <HeadingThree>Deck not found</HeadingThree>
        <Button type="link" href="/flash-card" variant="purple-ghost">
          Go back to search
        </Button>
      </ContainedWidthSection>
    );
  }

  const calculateTime = (start: Date, end?: Date | null) => {
    const endToUse = end ?? new Date();
    const diff = endToUse.getTime() - start.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} days`;
    }

    if (hours > 0) {
      return `${hours} hours`;
    }

    if (minutes > 0) {
      return `${minutes} minutes`;
    }

    return `${seconds} seconds`;
  };

  const orderedDecks = allUserDecks.sort((a, b) => {
    if (a.status === "COMPLETED" && b.status === "ACTIVE") {
      return 1; // a should come before b
    } else if (a.status === "ACTIVE" && b.status === "COMPLETED") {
      return -1; // b should come before a
    } else {
      // If statuses are the same or neither is "COMPLETED" or "ACTIVE",
      // compare by createdAt
      return a.createdAt.getTime() - b.createdAt.getTime();
    }
  });

  const classMap = {
    Easy: "text-green-500",
    Medium: "text-yellow-500",
    Hard: "text-red-500",
    "Very Hard": "text-red-900",
  };

  const hasIncomplete = allUserDecks.some((deck) => deck.status === "ACTIVE");

  // console.log({ slug });
  return (
    <>
      <FlashCardNav title="Flash Card" />
      <ContainedWidthSection>
        <div className="flex flex-col gap-4 rounded-2xl border-4 border-blue-100  bg-white px-8 py-6 align-top">
          <HeadingThree>{deck.content.title}</HeadingThree>
          <Paragraph>{deck.content.description}</Paragraph>
          {allUserDecks.length > 0 ? (
            hasIncomplete ? (
              <Button
                type="link"
                href={`/flash-card/${slug}?card=1`}
                variant="purple"
              >
                Restart Deck
              </Button>
            ) : (
              <Button
                type="link"
                href={`/flash-card/${slug}?card=1`}
                variant="purple"
              >
                Start Again
              </Button>
            )
          ) : (
            <Button
              type="link"
              href={`/flash-card/${slug}/start`}
              variant="purple"
            >
              Start Deck
            </Button>
          )}
          {allUserDecks.length > 0 ? (
            <table className="table-auto text-left">
              <thead>
                <tr>
                  <th>Attempt</th>
                  <th>Status</th>
                  <th>Started At</th>
                  <th>Total Time</th>
                  <th>Confidence</th>
                  <th className="w-100"></th>
                </tr>
              </thead>
              <tbody>
                {orderedDecks.map((deck, i, arr) => {
                  const confidence = calculateConfidence(deck.viewStore);
                  return (
                    <tr
                      key={deck.id}
                      className="bg-black-200 py-1 odd:bg-black-200 odd:bg-opacity-50"
                    >
                      <td>{arr.length - i}</td>
                      <td>{deck.status}</td>
                      <td>{deck.createdAt.toDateString()}</td>
                      <td>
                        {deck.status === "COMPLETED"
                          ? calculateTime(deck.createdAt, deck.finishedAt)
                          : "N/A"}
                      </td>
                      <td
                        className={
                          confidence !== "N/A" ? classMap[confidence] : ""
                        }
                      >
                        {confidence}
                      </td>
                      <td>
                        {deck.status === "COMPLETED" ? null : (
                          <Button
                            type="link"
                            href={`/flash-card/${slug}?continue=true`}
                            variant="purple-ghost"
                            extraClasses={["h-full !py-0"]}
                          >
                            Continue
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <Paragraph extraClasses={["p-4 bg-black-100 rounded-2xl"]}>
              No attempts yet
            </Paragraph>
          )}
        </div>
      </ContainedWidthSection>
    </>
  );
}

export const dynamic = "force-dynamic";
