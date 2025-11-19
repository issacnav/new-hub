"use client";

import { Button } from "@/components/Native/Button/Button";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import Image from "next/image";
import { cn } from "@/utils/className";
import { CheckBox } from "@/app/flash-card/[slug]/(inside)/spaced-repetition/CheckBox";
import { TempImage, deleteImgurImage, getImgurUrl } from "@/imgur";
import { ChevronDown, ChevronUp, ImageIcon, Trash2Icon } from "lucide-react";
import { set } from "zod";
import { v4 } from "uuid";
import {
  BlankCard,
  BlankFlashCardProps,
  CreateFlashCardFormData,
  ResizableImage,
  ResizableImageInputProps,
  createFlashCardDeck,
} from "@/db/Deck";
import { HorizontalChoices, VerticalChoices } from "@prisma/client";
import dynamic from "next/dynamic";
import { StylesConfig } from "react-select";
import { uploadImage } from "@/db/Quiz";
import axios from "axios";
import { createDeck } from "@/db/Flashcard";
const AsyncSelect = dynamic(() => import("react-select/async"), { ssr: false });

interface optionProps {
  value: string;
  label: string;
}

const colourStyles: StylesConfig = {
  control: (styles) => ({
    ...styles,
    borderRadius: "12px",
  }),
};

export const defaultResizableImage: ResizableImage = {
  src: {
    url: "",
    deletehash: "",
  },
  width: 100,
  height: 100,
  horizontal: HorizontalChoices.CENTER,
  vertical: VerticalChoices.MIDDLE,
};

export const blankCard = (): BlankCard => ({
  id: v4(),
  question: "",
  hint: "",
  questionImage: defaultResizableImage,
  answer: "",
  answerImage: defaultResizableImage,
  extras: "",
});

const maxWidth = 100;
const maxHeight = 100;

export const ResizableImageInput = ({
  label = "Image",
  iconOrButton = "icon",
  initialData = defaultResizableImage,
  title,
  description,
  onSave,
  onCancel,
}: ResizableImageInputProps) => {
  const init: TempImage = {
    url: initialData.src.url,
    deletehash: initialData.src.deletehash,
  };
  const [src, setSrc] = useState<TempImage>(init);
  const [width, setWidth] = useState(initialData.width);
  const [height, setHeight] = useState(initialData.height);
  const [horizontal, setHorizontal] = useState<HorizontalChoices>(
    initialData.horizontal,
  );
  const [vertical, setVertical] = useState<VerticalChoices>(
    initialData.vertical,
  );
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(
    initialData.width === initialData.height,
  );

  const imagePositionClass = useMemo(() => {
    const classes = [];
    if (horizontal === HorizontalChoices.LEFT) {
      classes.push("justify-start");
    } else if (horizontal === HorizontalChoices.RIGHT) {
      classes.push("justify-end");
    } else {
      classes.push("justify-center");
    }
    if (vertical === VerticalChoices.TOP) {
      classes.push("items-start");
    } else if (vertical === VerticalChoices.BOTTOM) {
      classes.push("items-end");
    } else {
      classes.push("items-center");
    }
    return classes;
  }, [horizontal, vertical]);

  const handleSetWidth = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (maintainAspectRatio) {
      setHeight(parseInt(e.target.value));
    }
    setWidth(parseInt(e.target.value));
  };
  const handleSetHeight = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (maintainAspectRatio) {
      setWidth(parseInt(e.target.value));
    }
    setHeight(parseInt(e.target.value));
  };

  const handleFileSubmit = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) {
      return;
    }
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "image");
    formData.append("title", title);
    if (description) {
      formData.append("description", description);
    }
    const response = await getImgurUrl(
      { success: false, image: { url: "", deletehash: "" } },
      formData,
    );
    // console.log("Response", response);
    if (response.success) {
      setSrc(response.image);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        src,
        width,
        height,
        horizontal,
        vertical,
      });
    }
  };

  const handleCancel = async () => {
    if (src.deletehash.length > 0) {
      await deleteImgurImage(src.deletehash);
    }

    setSrc(init);

    if (onCancel) {
      onCancel();
    }
  };

  return src.url.length === 0 ? (
    iconOrButton === "icon" ? (
      <label
        htmlFor="image"
        className="flex min-h-20 min-w-24 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-black-200"
      >
        <ImageIcon />
        <Paragraph
          textSize="text-sm"
          textColor="text-black-900"
          extraClasses={["font-medium leading-8"]}
        >
          {label}
        </Paragraph>
        <input
          type="file"
          name="image"
          id="image"
          onChange={handleFileSubmit}
          className="hidden"
        />
      </label>
    ) : (
      <div className="flex aspect-[1/1] h-64 w-auto flex-col items-center justify-center gap-4 rounded-xl border-2 border-black-200 bg-white">
        <Paragraph
          textSize="text-sm"
          textColor="text-black-900"
          extraClasses={["font-medium leading-8"]}
        >
          Recommended Ratio: 755 x 381
        </Paragraph>
        <label
          htmlFor="image"
          className="disabled:bg-purple-300 w-min cursor-pointer rounded-lg border-2 border-purple-500 bg-white px-4 py-2 text-xs text-purple-500 transition-colors hover:bg-purple-500 hover:text-white"
        >
          Upload
          <input
            type="file"
            name="image"
            id="image"
            onChange={handleFileSubmit}
            className="hidden"
          />
        </label>
      </div>
    )
  ) : (
    <div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black-300/40">
      <div className="flex h-fit max-h-[80%] w-fit flex-col overflow-y-auto overflow-x-hidden rounded-2xl border-2 border-blue-100 bg-white p-8">
        <div
          className={cn(
            imagePositionClass,
            "flex h-[381px] min-h-[381px] w-[755px] overflow-hidden rounded bg-blue-100 transition-all",
          )}
        >
          <div
            style={{
              height: `${height}%`,
              width: `${width}%`,
            }}
            className="relative "
          >
            <Image src={src.url} alt="Resizable image" layout="fill" />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col">
            <CheckBox
              name="maintainAspectRatio"
              title="Maintain Aspect Ratio"
              defaultChecked={maintainAspectRatio}
              onChange={(checked: boolean) => setMaintainAspectRatio(checked)}
              className="flex-row-reverse"
            />
            <div className="flex flex-col gap-2">
              <label htmlFor="width">Width</label>
              <input
                type="range"
                min="1"
                max={maxWidth}
                value={width}
                onChange={handleSetWidth}
                className="slider"
                id="width"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="height">Height</label>
              <input
                type="range"
                min="1"
                max={maxHeight}
                value={height}
                onChange={handleSetHeight}
                className="slider"
                id="height"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="horizontal">Horizontal</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="horizontal"
                  id="horizontal"
                  value={horizontal}
                  readOnly
                  hidden
                />
                <Button
                  type="button"
                  onClick={() => setHorizontal(HorizontalChoices.LEFT)}
                  variant={
                    horizontal === HorizontalChoices.LEFT
                      ? "purple"
                      : "purple-ghost"
                  }
                >
                  Left
                </Button>
                <Button
                  type="button"
                  onClick={() => setHorizontal(HorizontalChoices.CENTER)}
                  variant={
                    horizontal === HorizontalChoices.CENTER
                      ? "purple"
                      : "purple-ghost"
                  }
                >
                  Center
                </Button>
                <Button
                  type="button"
                  onClick={() => setHorizontal(HorizontalChoices.RIGHT)}
                  variant={
                    horizontal === HorizontalChoices.RIGHT
                      ? "purple"
                      : "purple-ghost"
                  }
                >
                  Right
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="vertical">Vertical</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="vertical"
                  id="vertical"
                  value={vertical}
                  readOnly
                  hidden
                />
                <Button
                  type="button"
                  onClick={() => setVertical(VerticalChoices.TOP)}
                  variant={
                    vertical === VerticalChoices.TOP ? "purple" : "purple-ghost"
                  }
                >
                  Top
                </Button>
                <Button
                  type="button"
                  onClick={() => setVertical(VerticalChoices.MIDDLE)}
                  variant={
                    vertical === VerticalChoices.MIDDLE
                      ? "purple"
                      : "purple-ghost"
                  }
                >
                  Middle
                </Button>
                <Button
                  type="button"
                  onClick={() => setVertical(VerticalChoices.BOTTOM)}
                  variant={
                    vertical === VerticalChoices.BOTTOM
                      ? "purple"
                      : "purple-ghost"
                  }
                >
                  Bottom
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end">
          <Button type="button" onClick={handleCancel} variant="purple-ghost">
            Cancel
          </Button>
          <Button type="button" onClick={handleSave} variant="purple">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

const BlankFlashCard = ({
  card,
  index,
  onChange,
  onDelete,
}: BlankFlashCardProps) => {
  // const [cardForm, setCardForm] = useState<BlankCard>({ ...card })
  const [isOpen, setIsOpen] = useState(false);
  const [editingQuestionThumbnail, setEditingQuestionThumbnail] =
    useState(false);
  const [editingAnswerThumbnail, setEditingAnswerThumbnail] = useState(false);

  const [question, setQuestion] = useState(card.question);
  const [hint, setHint] = useState(card.hint);
  const [answer, setAnswer] = useState(card.answer);
  const [extras, setExtras] = useState(card.extras);
  const [questionImage, setQuestionImage] = useState(card.questionImage);
  const [answerImage, setAnswerImage] = useState(card.answerImage);

  const [cleanState, setCleanState] = useState<BlankCard>({
    id: card.id,
    question,
    hint,
    questionImage,
    answer,
    answerImage,
    extras,
  });

  const handleSetQuestionImage = (data: ResizableImage) => {
    // card.questionImage = data
    // setCardForm(prev => ({ ...prev, questionImage: data }))
    setQuestionImage(data);
    // updateParent()
    setEditingQuestionThumbnail(false);
  };

  const handleSetAnswerImage = (data: ResizableImage) => {
    // card.answerImage = data
    // setCardForm(prev => ({ ...prev, answerImage: data }))
    setAnswerImage(data);
    // updateParent()
    setEditingAnswerThumbnail(false);
  };

  const handleSetQuestion = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setCardForm(prev => ({ ...prev, question: e.target.value }))
    setQuestion(e.target.value);
    // updateParent()
  };

  const handleSetHint = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setCardForm(prev => ({ ...prev, hint: e.target.value }))
    setHint(e.target.value);
    // updateParent()
  };

  const handleSetAnswer = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setCardForm(prev => ({ ...prev, answer: e.target.value }))
    setAnswer(e.target.value);
    // updateParent()
  };

  const handleSetExtras = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setCardForm(prev => ({ ...prev, extras: e.target.value }))
    // updateParent()
    setExtras(e.target.value);
  };

  const updateParent = useCallback(
    (data: BlankCard) => {
      if (onChange) {
        onChange(data);
      }
      setCleanState(data);
    },
    [onChange],
  );

  const handleDelete = () => {
    save();
    if (onDelete) {
      onDelete(card.id);
    }
  };

  const save = () => {
    updateParent({
      id: card.id,
      question,
      hint,
      questionImage,
      answer,
      answerImage,
      extras,
    });
  };

  // useEffect(() => {
  // }, [answer, answerImage, card.id, extras, hint, updateParent, question, questionImage])
  const isDirty = useMemo(() => {
    return (
      question !== cleanState.question ||
      hint !== cleanState.hint ||
      answer !== cleanState.answer ||
      extras !== cleanState.extras ||
      questionImage.src.url !== cleanState.questionImage.src.url ||
      answerImage.src.url !== cleanState.answerImage.src.url
    );
  }, [
    answer,
    answerImage,
    cleanState.extras,
    cleanState.answer,
    cleanState.answerImage,
    cleanState.hint,
    cleanState.question,
    cleanState.questionImage,
    extras,
    hint,
    question,
    questionImage,
  ]);

  return (
    <div className="w-full overflow-hidden rounded-xl border-2 border-black-200 bg-white">
      <div className="flex items-center justify-between bg-blue-200 px-9 py-6">
        <Paragraph>Card {index + 1}</Paragraph>
        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="purple-ghost"
            onClick={handleDelete}
            round={true}
            extraClasses={["!py-2 !px-2"]}
          >
            <Trash2Icon />
          </Button>
          <ChevronDown
            onClick={() => setIsOpen((prev) => !prev)}
            className={cn(
              "cursor-pointer transition-all",
              isOpen ? "rotate-180" : "",
            )}
          />
        </div>
      </div>
      <div
        className={cn(
          "flex flex-col gap-4 ",
          isOpen ? "h-fit px-9 py-6" : "h-0 px-0 py-0",
        )}
      >
        <div className="flex justify-between gap-4">
          {!editingQuestionThumbnail && questionImage.src.url.length > 0 ? (
            <div
              onClick={() => setEditingQuestionThumbnail(true)}
              className="relative flex min-h-20 min-w-24 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border-2 border-black-200 bg-white"
            >
              <Image
                src={questionImage.src.url}
                alt="Thumbnail"
                layout="fill"
                className="object-cover object-center"
              />
            </div>
          ) : (
            <ResizableImageInput
              title={question}
              initialData={questionImage}
              onSave={(d) => handleSetQuestionImage(d)}
              iconOrButton="icon"
            />
          )}
          <label htmlFor={`question-${card.id}`} className="w-full">
            <Paragraph>Front</Paragraph>
            <input
              type="text"
              name={`question-${card.id}`}
              id={`question-${card.id}`}
              value={question}
              onChange={handleSetQuestion}
              className="w-full border-black-200"
            />
          </label>
          <label htmlFor={`hint-${card.id}`} className="w-full">
            <Paragraph>Hint</Paragraph>
            <input
              type="text"
              name={`hint-${card.id}`}
              id={`hint-${card.id}`}
              value={hint}
              onChange={handleSetHint}
              className="w-full border-black-200"
            />
          </label>
        </div>
        <div className="h-[1px] w-full bg-black-200" />
        <div className="flex justify-between gap-4">
          {!editingAnswerThumbnail && answerImage.src.url.length > 0 ? (
            <div
              onClick={() => setEditingAnswerThumbnail(true)}
              className="relative flex min-h-20 min-w-24 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border-2 border-black-200 bg-white"
            >
              <Image
                src={answerImage.src.url}
                alt="Thumbnail"
                layout="fill"
                className="object-cover object-center"
              />
            </div>
          ) : (
            <ResizableImageInput
              title={answer}
              initialData={answerImage}
              onSave={(d) => handleSetAnswerImage(d)}
              iconOrButton="icon"
            />
          )}
          <label htmlFor={`answer-${card.id}`} className="w-full">
            <Paragraph>Back</Paragraph>
            <input
              type="text"
              name={`answer-${card.id}`}
              id={`answer-${card.id}`}
              value={answer}
              onChange={handleSetAnswer}
              className="w-full border-black-200"
            />
          </label>
        </div>
        <div className="h-[1px] w-full bg-black-200" />
        <label htmlFor={`extras-${card.id}`} className="w-full">
          <Paragraph>Extras</Paragraph>
          <input
            type="text"
            name={`extras-${card.id}`}
            id={`extras-${card.id}`}
            value={extras}
            onChange={handleSetExtras}
            className="w-full border-black-200"
          />
        </label>
        <Button
          type="button"
          onClick={save}
          disabled={!isDirty}
          variant={isDirty ? "purple" : "purple-ghost"}
          wide={true}
        >
          {isDirty ? "Save" : "Saved"}
        </Button>
      </div>
    </div>
  );
};

export const CreatePageInside = ({
  userId,
  categories,
}: {
  userId: string;
  categories: {
    id: string;
    name: string;
  }[];
}) => {
  const [pills, setPills] = useState<{ value: string; label: string }[]>([]);
  const cardTemplate = {
    question: "",
    questionImage: "",
    answer: "",
    answerImage: "",
    extras: "",
  };
  const [id, setId] = useState(0);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState([true]);
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState([cardTemplate]);
  const [formData, setFormData] = useState<CreateFlashCardFormData>({
    title: "",
    description: "",
    categories: [],
    thumbnail: {
      width: 100,
      height: 100,
      horizontal: HorizontalChoices.CENTER,
      vertical: VerticalChoices.MIDDLE,
      src: {
        url: "",
        deletehash: "",
      },
    },
    cards: {},
  });

  const titleRef = useRef<HTMLInputElement>(null);

  const options: optionProps[] = [];
  for (let i = 0; i < categories.length; i++) {
    options.push({
      value: categories[i].id,
      label: categories[i].name,
    });
  }

  const loadOptions = (
    inputValue: string,
    callback: (options: optionProps[]) => void,
  ) => {
    setTimeout(() => {
      callback(filterOptions(inputValue));
    }, 1000);
  };

  const filterOptions = (inputValue: string) => {
    return options.filter((i) =>
      i.label.toLowerCase().includes(inputValue.toLowerCase()),
    );
  };

  const [editingThumbnail, setEditingThumbnail] = useState(false);

  const setTitle = (title: string) => {
    setFormData((prev) => ({ ...prev, title }));
  };
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };
  const title = useMemo(() => formData.title, [formData.title]);

  const setDescription = (description: string) => {
    setFormData((prev) => ({ ...prev, description }));
  };
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDescription(e.target.value);
  };
  const description = useMemo(
    () => formData.description,
    [formData.description],
  );

  const doFormAction =
    (publish: boolean) => async (e: React.MouseEvent<HTMLButtonElement>) => {
      // console.log("Form data", formData);
      const response = await createFlashCardDeck(userId, formData, publish);
    };
  const handleSaveAsDraft = async () => {
    setLoading(true);
    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }

    await createDeck(
      title,
      description,
      "",
      title,
      cards,
      temp.map((pillId) => ({ id: pillId })),
    );
    setLoading(false);
  };

  const handlePublish = () => {};

  const handleSetThumbnail = (data: ResizableImage) => {
    setFormData((prev) => ({ ...prev, thumbnail: data }));
    setEditingThumbnail(false);
  };

  const handleCardUpdate = (card: BlankCard) => {
    setFormData((prev) => {
      // const cards = { ...prev.cards }
      // // console.log("Index", index, cards, card)
      // cards[card.id] = card
      return {
        ...prev,
        cards: {
          ...prev.cards,
          [card.id]: card,
        },
      };
    });
  };

  const tryActions = () => {
    if (formData.title.length === 0) {
      titleRef.current?.focus();
      titleRef.current?.scrollIntoView();
      return;
    }
  };

  const handleRemoveCard = (id: string) => {
    setFormData((prev) => {
      delete prev.cards[id];
      const cards = { ...prev.cards };
      if (Object.keys(cards).length === 0) {
        const newCard = blankCard();
        cards[newCard.id] = newCard;
      }
      return {
        ...prev,
        cards,
      };
    });
  };

  const addNewCard = () => {
    setCards((prevCards) => [...prevCards, cardTemplate]);
    setShow((prev) => [...prev, true]);
  };

  useEffect(() => {
    if (Object.keys(formData.cards).length === 0) {
      const newCard = blankCard();
      setFormData((prev) => ({ ...prev, cards: { [newCard.id]: newCard } }));
    }
  }, [formData.cards]);

  return (
    <div className="flex flex-col gap-6">
      <AdminInstanceHeading title="Create Flashcard">
        <Button
          type="button"
          onClick={handleSaveAsDraft}
          variant="purple-ghost"
        >
          Save as Draft
        </Button>
        <Button type="button" onClick={handlePublish} variant="purple">
          Publish
        </Button>
      </AdminInstanceHeading>
      <div className="h-[1px] w-full bg-black-200" />
      <div className="flex w-full flex-col gap-3">
        <label htmlFor="title">
          <Paragraph
            textSize="text-base"
            textColor="text-black-900"
            extraClasses={["font-medium leading-8"]}
          >
            Title
          </Paragraph>
        </label>
        <div>
          <input
            ref={titleRef}
            type="text"
            name="title"
            id="title"
            value={title}
            onChange={handleTitleChange}
            className="w-full border-black-200"
          />
        </div>
      </div>
      <div className="flex w-full flex-col gap-3">
        <label htmlFor="description">
          <Paragraph
            textSize="text-base"
            textColor="text-black-900"
            extraClasses={["font-medium leading-8"]}
          >
            Description
          </Paragraph>
        </label>
        <div>
          <input
            type="text"
            name="description"
            id="description"
            value={description}
            onChange={handleDescriptionChange}
            className="w-full border-black-200"
          />
        </div>
      </div>
      <div className="flex w-full gap-4" onClick={() => tryActions()}>
        <div
          className={cn(
            "flex min-w-64 flex-col gap-2",
            formData.title.length > 0 ? "" : "pointer-events-none",
          )}
        >
          <Paragraph
            textSize="text-base"
            textColor="text-black-900"
            extraClasses={["font-medium leading-8"]}
          >
            Thumbnail
          </Paragraph>
          {!editingThumbnail && formData.thumbnail.src.url.length > 0 ? (
            <div
              onClick={() => setEditingThumbnail(true)}
              className="relative flex aspect-[1/1] h-64 w-auto min-w-64 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border-2 border-black-200 bg-white"
            >
              <Image
                src={formData.thumbnail.src.url}
                alt="Thumbnail"
                layout="fill"
                className="object-cover object-center"
              />
            </div>
          ) : (
            <ResizableImageInput
              title={title}
              description={description}
              initialData={formData.thumbnail}
              onSave={handleSetThumbnail}
              iconOrButton="button"
            />
          )}
        </div>
        <div className="flex w-full flex-col gap-2">
          <Paragraph
            textSize="text-base"
            textColor="text-black-900"
            extraClasses={["font-medium leading-8"]}
          >
            File Parser
          </Paragraph>
          <div
            onClick={() => {}}
            className="relative flex h-64 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-black-200 bg-white"
          >
            <Paragraph
              textSize="text-sm"
              textColor="text-black-900"
              extraClasses={["font-medium"]}
            >
              Add a file
            </Paragraph>
            <Paragraph
              textSize="text-xs"
              textColor="text-black-400"
              extraClasses={[""]}
            >
              Files: Text Only
            </Paragraph>
            <Button type="link" variant="purple-ghost" href="#">
              Upload
            </Button>
          </div>
        </div>
      </div>
      <Paragraph
        textSize="text-base"
        textColor="text-black-900"
        extraClasses={["font-medium leading-8"]}
      >
        Card Topic
      </Paragraph>
      <AsyncSelect
        cacheOptions
        loadOptions={loadOptions}
        defaultOptions
        isMulti
        styles={colourStyles}
        value={pills}
        onChange={(selected: any) => {
          setPills([...selected]);
        }}
      />
      <div className="w-full">
        <div className={cn("flex flex-col gap-4")}>
          <Paragraph
            textSize="text-base"
            textColor="text-black-900"
            extraClasses={["font-medium leading-8"]}
          >
            Cards
          </Paragraph>
          {cards.map((card, index) => (
            <div
              className="w-full rounded-xl border-[1px] border-black-200 bg-white"
              key={index}
            >
              <div className="flex items-center justify-between border-b-[1px] border-black-200 px-6 py-4">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Card {index + 1}
                </Paragraph>
                <div className="flex items-center gap-2">
                  <Button
                    variant={"purple-ghost"}
                    type="button"
                    onClick={() => {
                      setOpen(true);
                      setId(index);
                    }}
                    round={true}
                    extraClasses={["!py-2 !px-2"]}
                  >
                    <Trash2Icon />
                  </Button>
                  <Button
                    variant={"purple-ghost"}
                    type="button"
                    onClick={() => {
                      setShow((prevShow) => {
                        const newShow = [...prevShow];
                        newShow[index] = !newShow[index];
                        return newShow;
                      });
                    }}
                    round={true}
                    extraClasses={["!py-2 !px-2", "!border-0"]}
                  >
                    <ChevronUp className={`${show ? "scale-y-[-1]" : ""}`} />
                  </Button>
                </div>
              </div>
              {show[index] && (
                <div className="flex w-full flex-col gap-8 px-6 py-8">
                  <Paragraph textSize="text-sm">Question</Paragraph>
                  <textarea
                    className="rounded-xl border-[1px] border-black-200 bg-white p-4"
                    placeholder="Write question here"
                    value={card.question}
                    onChange={(e) => {
                      setCards((prevCards) => {
                        const newCards = [...prevCards];
                        newCards[index].question = e.target.value;
                        return newCards;
                      });
                    }}
                  ></textarea>
                  <div className="flex flex-col gap-3">
                    <Paragraph textSize="text-sm">Question Image</Paragraph>
                    <div className="flex items-center gap-4">
                      <div className="flex w-32 justify-center rounded-xl border-[1px] border-black-200 py-8">
                        <input
                          type="file"
                          id={`question-image-${index}`}
                          style={{ display: "none" }}
                          accept="image/*"
                          onChange={async (e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              setLoading(true);
                              const file = e.target.files[0];

                              const formData = new FormData();
                              formData.append("file", file);
                              const response = await uploadImage();
                              const data = JSON.parse(response);
                              axios
                                .post(data.result.uploadURL, formData)
                                .then((res) => {
                                  setLoading(false);
                                  const public_url = `https://imagedelivery.net/_MWrBY5587_qMUtnlhQCww/${data.result.id}/public`;
                                  setCards((prevCards) => {
                                    const newCards = [...prevCards];
                                    newCards[index].questionImage = public_url;
                                    return newCards;
                                  });
                                })
                                .catch((err) => {
                                  setLoading(false);
                                  // console.log(err);
                                });
                            }
                          }}
                        />
                        <Button
                          type="button"
                          onClick={() => {}}
                          variant={"purple-ghost"}
                          extraClasses={["text-center", "!px-4"]}
                        >
                          <label htmlFor={`question-image-${index}`}>
                            Upload
                          </label>
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Paragraph textSize="text-sm">Answer</Paragraph>
                  <textarea
                    className="rounded-xl border-[1px] border-black-200 bg-white p-4"
                    placeholder="Write question here"
                    value={card.answer}
                    onChange={(e) => {
                      setCards((prevCards) => {
                        const newCards = [...prevCards];
                        newCards[index].answer = e.target.value;
                        return newCards;
                      });
                    }}
                  ></textarea>
                  <div className="flex flex-col gap-3">
                    <Paragraph textSize="text-sm">Answer Image</Paragraph>
                    <div className="flex items-center gap-4">
                      <div className="flex w-32 justify-center rounded-xl border-[1px] border-black-200 py-8">
                        <input
                          type="file"
                          id={`question-image-${index}`}
                          style={{ display: "none" }}
                          accept="image/*"
                          onChange={async (e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              setLoading(true);
                              const file = e.target.files[0];

                              const formData = new FormData();
                              formData.append("file", file);
                              const response = await uploadImage();
                              const data = JSON.parse(response);
                              axios
                                .post(data.result.uploadURL, formData)
                                .then((res) => {
                                  setLoading(false);
                                  const public_url = `https://imagedelivery.net/_MWrBY5587_qMUtnlhQCww/${data.result.id}/public`;
                                  setCards((prevCards) => {
                                    const newCards = [...prevCards];
                                    newCards[index].answerImage = public_url;
                                    return newCards;
                                  });
                                })
                                .catch((err) => {
                                  setLoading(false);
                                  // console.log(err);
                                });
                            }
                          }}
                        />
                        <Button
                          type="button"
                          onClick={() => {}}
                          variant={"purple-ghost"}
                          extraClasses={["text-center", "!px-4"]}
                        >
                          <label htmlFor={`question-image-${index}`}>
                            Upload
                          </label>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <Button
        type="button"
        onClick={addNewCard}
        variant="purple-ghost"
        wide={true}
      >
        Add New Card
      </Button>
    </div>
  );
};
