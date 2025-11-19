"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { CirclePlus, Trash2Icon, ChevronUp, FileUp } from "lucide-react";
import { FullQuiz, FullQuizQuestion, FullDeck, FullNote } from "@/db/types";
import { editQuiz, uploadImage, editPublishQuiz } from "@/db/Quiz";
import { ConfirmationModal } from "@/components/Modal/ConfirmationModal";
import { SpinnerModal } from "@/components/Modal/SpinnerModal";
import axios from "axios";
import dynamic from "next/dynamic";
import { StylesConfig } from "react-select";
import { editDeck } from "@/db/Flashcard";
import { FullImage } from "@/db/types";
import { FullNoteProps } from "@/db/Flashcard";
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

interface NewCardProps {
  question: string;
  questionImage: string;
  answerImage: string;
  answer: string;
}

interface EditProps {
  deck: FullDeck;
  categories: {
    id: string;
    name: string;
  }[];
}

export const EditDeck = ({ deck, categories }: EditProps) => {
  const quizId = deck.id;
  const [id, setId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [imageNames, setImageNames] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [newId, setNewId] = useState(0);
  const [newOpen, setNewOpen] = useState(false);
  const [show, setShow] = useState<Boolean[]>([]);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailURL, setThumbnailURL] = useState("");
  const [pills, setPills] = useState<{ value: string; label: string }[]>([]);
  const cardTemplate = {
    question: "",
    questionImage: "",
    answer: "",
    answerImage: "",
    extras: "",
  };
  const [cards, setCards] = useState<FullNote[]>([]);
  const [newCards, setNewCards] = useState<NewCardProps[]>([]);
  const [updateCards, setUpdateCards] = useState<FullNoteProps[]>([]);
  const [removeQuestions, setRemoveCards] = useState<FullNoteProps[]>([]);

  const options: optionProps[] = [];
  for (let i = 0; i < categories.length; i++) {
    options.push({
      value: categories[i].id,
      label: categories[i].name,
    });
  }

  useEffect(() => {
    setTitle(deck.content.title);
    setTopic(deck.content.slug);
    setDescription(deck.content.description || "");
    setCards(deck.cards || []);
    setThumbnail(deck.content.thumbnail?.url || "");
    setThumbnailURL(deck.content.thumbnail?.url || "");
    setPills(() => {
      let temp: { value: string; label: string }[] = [];
      for (let i = 0; i < deck.content.categories.length; i++) {
        temp.push({
          value: deck.content.categories[i].id,
          label: deck.content.categories[i].name,
        });
      }
      return temp;
    });
    setShow((prevShow) => {
      let temp = [...prevShow];
      for (let i = 0; i < deck.cards.length; i++) {
        temp.push(true);
      }
      temp.push(true);
      return temp;
    });
    setImageNames((prevImageNames) => {
      let temp = [...prevImageNames];
      for (let i = 0; i < deck.cards.length; i++) {
        temp.push("");
      }
      return temp;
    });
  }, [
    deck.content.title,
    deck.content.slug,
    deck.content.description,
    deck.cards,
    deck.content.thumbnail,
    deck.content.categories,
  ]);

  const handleDraft = async () => {
    setLoading(true);
    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }

    await editDeck(
      quizId,
      rating,
      title,
      topic,
      thumbnail,
      description,
      updateCards,
      removeQuestions,
      newCards,
      temp.map((pillId) => ({ id: pillId })),
    );

    setLoading(false);
  };

  const handlePublish = async () => {
    setLoading(true);

    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }

    await editDeck(
      quizId,
      rating,
      title,
      topic,
      thumbnail,
      description,
      updateCards,
      removeQuestions,
      newCards,
      temp.map((pillId) => ({ id: pillId })),
    );
    setLoading(false);
  };

  const parseText = (data: any) => {
    const regex =
      /([^:\n]+):\s*\n([^\n]+)\n([^\n]+)\n([^\n]+)\n([^\n]+)\nAnswer:\s*([^\n]+)/g;
    let match;
    const result = [];

    while ((match = regex.exec(data)) !== null) {
      const question = match[1].trim();
      const options = [
        match[2].trim(),
        match[3].trim(),
        match[4].trim(),
        match[5].trim(),
      ];
      const answer = match[6].trim();

      result.push({ question, options, answer });
    }
    return result;
  };

  const filterOptions = (inputValue: string) => {
    return options.filter((i) =>
      i.label.toLowerCase().includes(inputValue.toLowerCase()),
    );
  };

  const loadOptions = (
    inputValue: string,
    callback: (options: optionProps[]) => void,
  ) => {
    setTimeout(() => {
      callback(filterOptions(inputValue));
    }, 1000);
  };

  return (
    <div className="mb-8 mt-7">
      <SpinnerModal isOpen={loading} />
      <ConfirmationModal
        isOpen={open}
        index={id}
        onChoose={(choice, index) => {
          setOpen(false);
          if (choice) {
            setRemoveCards((prevRemoveCards) => {
              const removeCards = [...prevRemoveCards];
              //   removeCards.push(cards[index]);
              return removeCards;
            });
            setCards((prevCards) => {
              const newCards = [...prevCards];
              newCards.splice(index, 1);
              return newCards;
            });
            setShow((prevShow) => {
              const newShow = [...prevShow];
              newShow.splice(index, 1);
              return newShow;
            });
            setImageNames((prevImageNames) => {
              const imageNames = [...prevImageNames];
              imageNames.splice(index, 1);
              return imageNames;
            });
          }
        }}
      />
      <ConfirmationModal
        isOpen={newOpen}
        index={newId}
        onChoose={(choice, index) => {
          setNewOpen(false);
          if (choice) {
            setNewCards((prevNewCards) => {
              const newCards = [...prevNewCards];
              newCards.splice(index, 1);
              return newCards;
            });
            setShow((prevShow) => {
              const newShow = [...prevShow];
              newShow.splice(index, 1);
              return newShow;
            });
          }
        }}
      />
      <AdminInstanceHeading title="Edit Quiz">
        <Button
          type="button"
          onClick={handleDraft}
          variant={"purple-ghost"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Save as draft
        </Button>
        <Button
          type="button"
          onClick={handlePublish}
          variant={"purple"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Publish
        </Button>
      </AdminInstanceHeading>
      <div className="mt-8 h-[1px] w-full bg-black-200"></div>
      <div className="mt-8 flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <Paragraph textColor="text-black-900">File Parser</Paragraph>
          <div className="flex h-12 items-center gap-4">
            <Button
              type="button"
              onClick={() => {}}
              round={false}
              variant="purple-ghost"
              extraClasses={["!w-16", "!h-16", "m-0"]}
            >
              <label htmlFor="parse-file" className="cursor-pointer">
                <FileUp className="h-10 w-10" />
              </label>
              <input
                type="file"
                id="parse-file"
                style={{ display: "none" }}
                accept="text/plain"
                // onChange={(event) => {
                //   if (event.target.files) {
                //     const file = event.target.files[0];
                //     if (file.type !== "text/plain") {
                //       throw new Error("Please upload the txt file.");
                //       return;
                //     }
                //     if (file) {
                //       setLoading(true);
                //       const reader = new FileReader();
                //       reader.onload = function (e) {
                //         const result = e.target?.result;
                //         if (result) {
                //           const parsedQuestions = parseText(result);
                //           let newQuestions = [];
                //           let newShows = [];
                //           for (let i = 0; i < parsedQuestions.length; i++) {
                //             newQuestions.push({
                //               content: parsedQuestions[i].question,
                //               imageName: "",
                //               thumbnail: "",
                //               explanation: "",
                //               options: [
                //                 {
                //                   content: parsedQuestions[i].options[0],
                //                   correct:
                //                     parsedQuestions[i].options[0] ===
                //                     parsedQuestions[i].answer,
                //                 },
                //                 {
                //                   content: parsedQuestions[i].options[1],
                //                   correct:
                //                     parsedQuestions[i].options[1] ===
                //                     parsedQuestions[i].answer,
                //                 },
                //                 {
                //                   content: parsedQuestions[i].options[2],
                //                   correct:
                //                     parsedQuestions[i].options[2] ===
                //                     parsedQuestions[i].answer,
                //                 },
                //                 {
                //                   content: parsedQuestions[i].options[3],
                //                   correct:
                //                     parsedQuestions[i].options[3] ===
                //                     parsedQuestions[i].answer,
                //                 },
                //               ],
                //             });
                //             newShows.push(true);
                //           }
                //           setNewCards(() => [...newQuestions]);
                //           setShow(() => [...newShows]);
                //           setLoading(false);
                //         }
                //       };
                //       reader.readAsText(file);
                //     }
                //   }
                // }}
              />
            </Button>
            <div className="flex flex-col">
              <Paragraph textSize="text-xs" textColor="text-black-900">
                Add a file
              </Paragraph>
              <Paragraph textSize="text-xs">File Type: TXT</Paragraph>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Rating</Paragraph>
          <input
            className="rounded-xl border-[1px] border-black-200 bg-white p-4"
            type="number"
            placeholder="Title"
            value={rating}
            onChange={(e) => {
              setRating(Number(e.target.value));
            }}
          ></input>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Title</Paragraph>
          <input
            className="rounded-xl border-[1px] border-black-200 bg-white p-4"
            placeholder="Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          ></input>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Description</Paragraph>
          <input
            className="rounded-xl border-[1px] border-black-200 bg-white p-4"
            placeholder="Description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          ></input>
        </div>
        <div className="flex gap-5">
          <div className="flex w-64 flex-col gap-3">
            <Paragraph textColor="text-black-900">Thumbnail</Paragraph>
            <div
              className="flex h-64 w-full items-center justify-center rounded-xl border-[1px] border-black-200 bg-white"
              style={{
                backgroundImage: `url(${thumbnailURL})`,
                backgroundSize: "100% 100%",
              }}
            >
              <div className="flex flex-col items-center gap-3">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Recommended Ratio: 500 x 500
                </Paragraph>
                <input
                  type="file"
                  id="thumbnail-image"
                  style={{ display: "none" }}
                  accept="image/*"
                  onChange={async (e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setLoading(true);
                      setThumbnailURL(URL.createObjectURL(e.target.files[0]));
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
                          setThumbnail(public_url);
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
                  <label htmlFor="thumbnail-image">Upload</label>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Quiz Topic</Paragraph>
          <input
            className="rounded-xl border-[1px] border-black-200 bg-white p-4"
            placeholder="Topic"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
            }}
          ></input>
        </div>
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
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Questions</Paragraph>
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
                                    // newCards[index].questionImage = public_url;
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
                                    // newCards[index].answerImage = public_url;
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
          {newCards.map((card, index) => (
            <div
              className="w-full rounded-xl border-[1px] border-black-200 bg-white"
              key={index + 1 + cards.length}
            >
              <div className="flex items-center justify-between border-b-[1px] border-black-200 px-6 py-4">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Card {index + 1 + cards.length}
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
                  <Paragraph textSize="text-sm">Card</Paragraph>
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
                                    // newCards[index].questionImage = public_url;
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
                                    // newCards[index].answerImage = public_url;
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
          {/* <div className="flex justify-start">
            <Button
              type="button"
              onClick={() => {
                setNewCards((prev) => [...prev, cardTemplate]);
                setShow((prev) => [...prev, true]);
              }}
              variant={"purple-ghost"}
              extraClasses={["text-center", "!px-4", "m-0"]}
            >
              <CirclePlus /> Add Card
            </Button>
          </div> */}
        </div>
      </div>
    </div>
  );
};
