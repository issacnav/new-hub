"use client";

import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { markConfidence } from "@/db/UserDeck";
import { UserDeck } from "@prisma/client";
import { FrownIcon, MehIcon, SmileIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";



export const ConfidenceBar = ({ deck }: { deck: UserDeck }) => {
  const pathName = usePathname();
  const [viewStoreToUse, setViewStoreToUse] = useState(deck.viewStore);
  const [loading, setLoading] = useState(false);

  const cardId = useMemo(() => {
    return decodeURIComponent(pathName.split("/").pop() ?? "");
  }, [pathName]);

  const confidence = useMemo(() => {
    return viewStoreToUse[cardId]?.confidence ?? 0;
  }, [viewStoreToUse, cardId]);

  const doMarkConfidence = useCallback(async (confidence: 0 | 1 | 2 | 3 | 4) => {
    setLoading(true);
    const newViewStore = await markConfidence(deck.id, cardId, deck.userId, confidence);
    if (newViewStore) {
      setViewStoreToUse(newViewStore.viewStore);
    }
    setLoading(false);
  }, [deck, cardId]);

  const handleKeyEvent = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "1") {
        doMarkConfidence(3)
      }
      if (event.key === "2") {
        doMarkConfidence(2)
      }
      if (event.key === "3") {
        doMarkConfidence(1)
      }
    },
    [doMarkConfidence],
  );

  useEffect(() => {
    if (document) {
      document.addEventListener('keydown', handleKeyEvent);      
    }

    return () => {
      document.removeEventListener('keydown', handleKeyEvent);
    }
  },[handleKeyEvent])

  return (
    <div className="flex h-fit w-full flex-row flex-wrap items-center justify-between rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
      <Paragraph>Confidence Level</Paragraph>
      <div className="flex flex-row flex-nowrap gap-2">
        <Button
          type="button"
          variant="red-ghost"
          extraClasses={["flex flex-row gap-2.5 items-center group/red", confidence === 3 ? "!text-white !bg-red-500" : ""]}
          disabled={loading}
          onClick={() => doMarkConfidence(3)}
        >
          <Paragraph extraClasses={["group-hover/red:text-white", confidence === 3 ? "!text-white" : ""]}>
            Low
          </Paragraph>
          <FrownIcon className={`h-6 w-6 text-red-500 group-hover/red:text-white ${confidence === 3 ? "!text-white" : ""}`} />
        </Button>
        <Button
          type="button"
          variant="yellow-ghost"
          extraClasses={["flex flex-row gap-2.5 items-center group/yellow", confidence === 2 ? "!text-white !bg-yellow-500" : ""]}
          disabled={loading}
          onClick={() => doMarkConfidence(2)}
        >
          <Paragraph extraClasses={["group-hover/yellow:text-white", confidence === 2 ? "!text-white" : ""]}>
            Medium
          </Paragraph>
          <MehIcon className={`h-6 w-6 text-yellow-500 group-hover/yellow:text-white ${confidence === 2 ? "!text-white" : ""}`} />
        </Button>
        <Button
          type="button"
          variant="green-ghost"
          extraClasses={["flex flex-row gap-2.5 items-center group/green", confidence === 1 ? "!text-white !bg-green-500" : ""]}
          disabled={loading}
          onClick={() => doMarkConfidence(1)}
        >
          <Paragraph extraClasses={["group-hover/green:text-white", confidence === 1 ? "!text-white" : ""]}>
            High
          </Paragraph>
          <SmileIcon className={`h-6 w-6 text-green-500 group-hover/green:text-white ${confidence === 1 ? "!text-white" : ""}`} />
        </Button>
      </div>
    </div>
  );
};
