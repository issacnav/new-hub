"use client";

import { useState } from "react";

type Card = {
  id: string;
  question: string;
  answer: string;
  questionImage: string;
  answerImage: string;
};

export const DeckFrom = ({
  init: { title = "", description = "", cards = [] },
}: {
  init: {
    title?: string;
    description?: string;
    cards?: Partial<Card>[];
  };
}) => {
  const [titleValue, setTitleValue] = useState<string>(title);
  const [descriptionValue, setDescriptionValue] = useState<string>(description);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitleValue(e.target.value);
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDescriptionValue(e.target.value);
  };

  return (
    <form className="">
      <div className="w-full">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          placeholder="Title"
          value={titleValue}
          onChange={handleTitleChange}
        />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <input
          type="text"
          id="description"
          name="description"
          placeholder="description"
          value={descriptionValue}
          onChange={handleDescriptionChange}
        />
      </div>

      <div></div>
    </form>
  );
};
