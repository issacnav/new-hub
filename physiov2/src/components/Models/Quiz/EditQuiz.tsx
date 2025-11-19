"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { CirclePlus, Trash2Icon, ChevronUp, FileUp } from "lucide-react";
import { FullQuiz, FullQuizQuestion } from "@/db/types";
import { editQuiz, uploadImage, editPublishQuiz } from "@/db/Quiz";
import { ConfirmationModal } from "@/components/Modal/ConfirmationModal";
import { SpinnerModal } from "@/components/Modal/SpinnerModal";
import axios from "axios";
import dynamic from "next/dynamic";
import { StylesConfig } from "react-select";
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

interface NewQuestionProps {
  content: string;
  thumbnail: string;
  explanation: string;
  imageName: string;
  options: {
    content: string;
    correct: boolean;
  }[];
}

interface EditProps {
  quiz: FullQuiz;
  categories: {
    id: string;
    name: string;
  }[];
}

export const EditQuiz = ({ quiz, categories }: EditProps) => {
  const quizId = quiz.id;
  const [id, setId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [imageNames, setImageNames] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [newId, setNewId] = useState(0);
  const [newOpen, setNewOpen] = useState(false);
  const [show, setShow] = useState<Boolean[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailURL, setThumbnailURL] = useState("");
  const [pills, setPills] = useState<{ value: string; label: string }[]>([]);
  const questionTemplate = {
    content: "",
    thumbnail: "",
    explanation: "",
    imageName: "",
    options: [
      {
        content: "",
        correct: false,
      },
      {
        content: "",
        correct: false,
      },
      {
        content: "",
        correct: false,
      },
      {
        content: "",
        correct: false,
      },
    ],
  };
  const [questions, setQuestions] = useState<FullQuizQuestion[]>([]);
  const [newQuestions, setNewQuestions] = useState<NewQuestionProps[]>([]);
  const [updateQuestions, setUpdateQuestions] = useState<FullQuizQuestion[]>(
    [],
  );
  const [removeQuestions, setRemoveQuestions] = useState<FullQuizQuestion[]>(
    [],
  );

  const options: optionProps[] = [];
  for (let i = 0; i < categories.length; i++) {
    options.push({
      value: categories[i].id,
      label: categories[i].name,
    });
  }

  useEffect(() => {
    setTitle(quiz.content.title);
    setTopic(quiz.content.slug);
    setDescription(quiz.content.description || "");
    setQuestions(quiz.questions || []);
    setThumbnail(quiz.content.thumbnail?.url || "");
    setThumbnailURL(quiz.content.thumbnail?.url || "");
    setPills(() => {
      let temp: { value: string; label: string }[] = [];
      for (let i = 0; i < quiz.content.categories.length; i++) {
        temp.push({
          value: quiz.content.categories[i].id,
          label: quiz.content.categories[i].name,
        });
      }
      return temp;
    });
    setShow((prevShow) => {
      let temp = [...prevShow];
      for (let i = 0; i < quiz.questions.length; i++) {
        temp.push(true);
      }
      temp.push(true);
      return temp;
    });
    setImageNames((prevImageNames) => {
      let temp = [...prevImageNames];
      for (let i = 0; i < quiz.questions.length; i++) {
        temp.push("");
      }
      return temp;
    });
  }, [
    quiz.content.title,
    quiz.content.slug,
    quiz.content.description,
    quiz.questions,
    quiz.content.thumbnail,
    quiz.content.categories,
  ]);

  const handleDraft = async () => {
    setLoading(true);
    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }

    await editQuiz(
      quizId,
      title,
      topic,
      thumbnail,
      description,
      updateQuestions,
      newQuestions,
      removeQuestions,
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

    await editPublishQuiz(
      quizId,
      title,
      topic,
      thumbnail,
      description,
      questions,
      newQuestions,
      removeQuestions,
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
            setRemoveQuestions((prevRemoveQuestions) => {
              const removeQuestions = [...prevRemoveQuestions];
              removeQuestions.push(questions[index]);
              return removeQuestions;
            });
            setQuestions((prevQuestions) => {
              const newQuestions = [...prevQuestions];
              newQuestions.splice(index, 1);
              return newQuestions;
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
            setNewQuestions((prevNewQuestions) => {
              const newNewQuestions = [...prevNewQuestions];
              newNewQuestions.splice(index, 1);
              return newNewQuestions;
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
                onChange={(event) => {
                  if (event.target.files) {
                    const file = event.target.files[0];
                    if (file.type !== "text/plain") {
                      throw new Error("Please upload the txt file.");
                      return;
                    }
                    if (file) {
                      setLoading(true);
                      const reader = new FileReader();
                      reader.onload = function (e) {
                        const result = e.target?.result;
                        if (result) {
                          const parsedQuestions = parseText(result);
                          let newQuestions = [];
                          let newShows = [];
                          for (let i = 0; i < parsedQuestions.length; i++) {
                            newQuestions.push({
                              content: parsedQuestions[i].question,
                              imageName: "",
                              thumbnail: "",
                              explanation: "",
                              options: [
                                {
                                  content: parsedQuestions[i].options[0],
                                  correct:
                                    parsedQuestions[i].options[0] ===
                                    parsedQuestions[i].answer,
                                },
                                {
                                  content: parsedQuestions[i].options[1],
                                  correct:
                                    parsedQuestions[i].options[1] ===
                                    parsedQuestions[i].answer,
                                },
                                {
                                  content: parsedQuestions[i].options[2],
                                  correct:
                                    parsedQuestions[i].options[2] ===
                                    parsedQuestions[i].answer,
                                },
                                {
                                  content: parsedQuestions[i].options[3],
                                  correct:
                                    parsedQuestions[i].options[3] ===
                                    parsedQuestions[i].answer,
                                },
                              ],
                            });
                            newShows.push(true);
                          }
                          setNewQuestions(() => [...newQuestions]);
                          setShow(() => [...newShows]);
                          setLoading(false);
                        }
                      };
                      reader.readAsText(file);
                    }
                  }
                }}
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
          {questions.map((question, index) => (
            <div
              className="w-full rounded-xl border-[1px] border-black-200 bg-white"
              key={index}
            >
              <div className="flex items-center justify-between border-b-[1px] border-black-200 px-6 py-4">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Question {index + 1}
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
                  <textarea
                    className="rounded-xl border-[1px] border-black-200 bg-white p-4"
                    placeholder="Write question here"
                    value={question.question}
                    onChange={(e) => {
                      setQuestions((prevQuestions) => {
                        const newQuestions = [...prevQuestions];
                        newQuestions[index].question = e.target.value;
                        return newQuestions;
                      });
                      if (updateQuestions.length > 0) {
                        setUpdateQuestions((prevUpdateQuestions) => {
                          const existingQuestion = prevUpdateQuestions.find(
                            (q) => q.id === question.id,
                          );
                          if (!existingQuestion) {
                            return [...prevUpdateQuestions, question];
                          }
                          return prevUpdateQuestions;
                        });
                      } else {
                        setUpdateQuestions([question]);
                      }
                    }}
                  ></textarea>
                  <div className="flex flex-col gap-3">
                    <Paragraph textSize="text-sm">Thumbnail</Paragraph>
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
                              setImageNames((prevImageNames) => {
                                const imageNames = [...prevImageNames];
                                imageNames[index] = file.name;
                                return imageNames;
                              });
                              const formData = new FormData();
                              formData.append("file", file);
                              const response = await uploadImage();
                              const data = JSON.parse(response);
                              axios
                                .post(data.result.uploadURL, formData)
                                .then((res) => {
                                  setLoading(false);
                                  const public_url = `https://imagedelivery.net/_MWrBY5587_qMUtnlhQCww/${data.result.id}/public`;
                                  setQuestions((prevQuestions) => {
                                    const newQuestions = [...prevQuestions];
                                    newQuestions[index].thumbnail = public_url;
                                    return newQuestions;
                                  });
                                  if (updateQuestions.length > 0) {
                                    setUpdateQuestions(
                                      (prevUpdateQuestions) => {
                                        const existingQuestion =
                                          prevUpdateQuestions.find(
                                            (q) => q.id === question.id,
                                          );
                                        if (!existingQuestion) {
                                          return [
                                            ...prevUpdateQuestions,
                                            question,
                                          ];
                                        }
                                        return prevUpdateQuestions;
                                      },
                                    );
                                  } else {
                                    setUpdateQuestions([question]);
                                  }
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
                      <Paragraph textSize="text-xs">
                        {imageNames[index]}
                      </Paragraph>
                    </div>
                  </div>
                  <div className="flex flex-row gap-4">
                    <div className="flex w-1/2 flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                          1
                        </p>
                        <Paragraph
                          textColor="text-black-900"
                          textSize="text-sm"
                        >
                          Option
                        </Paragraph>
                      </div>
                      <div className="flex rounded-lg border-[1px] border-black-200">
                        <input
                          className="w-full border-none bg-white p-4"
                          placeholder="Write option here"
                          value={question.options[0].value}
                          onChange={(e) => {
                            const temp = e.target.value;
                            setQuestions((prevQuestions) => {
                              return prevQuestions.map((q, i) => {
                                if (i === index) {
                                  const updatedOptions = [...q.options];
                                  updatedOptions[0].value = temp;
                                  return { ...q, option: updatedOptions };
                                }
                                return q;
                              });
                            });
                            if (updateQuestions.length > 0) {
                              setUpdateQuestions((prevUpdateQuestions) => {
                                const existingQuestion =
                                  prevUpdateQuestions.find(
                                    (q) => q.id === question.id,
                                  );
                                if (!existingQuestion) {
                                  return [...prevUpdateQuestions, question];
                                }
                                return prevUpdateQuestions;
                              });
                            } else {
                              setUpdateQuestions([question]);
                            }
                          }}
                        ></input>
                        <div className="mr-4 flex items-center gap-2">
                          <Paragraph
                            extraClasses={["text-[12px]"]}
                            textColor="text-black-900"
                          >
                            Correct
                          </Paragraph>
                          <label className="inline-flex cursor-pointer items-center">
                            <input
                              type="checkbox"
                              value={question.options[0].id}
                              checked={
                                question.correctOptionId ===
                                question.options[0].id
                              }
                              onChange={(e) => {
                                const checked = e.target.value;
                                setQuestions((prevQuestions) => {
                                  return prevQuestions.map((q, i) => {
                                    if (i === index) {
                                      q.correctOptionId = checked;
                                    }
                                    return q;
                                  });
                                });
                                if (updateQuestions.length > 0) {
                                  setUpdateQuestions((prevUpdateQuestions) => {
                                    const existingQuestion =
                                      prevUpdateQuestions.find(
                                        (q) => q.id === question.id,
                                      );
                                    if (!existingQuestion) {
                                      return [...prevUpdateQuestions, question];
                                    }
                                    return prevUpdateQuestions;
                                  });
                                } else {
                                  setUpdateQuestions([question]);
                                }
                              }}
                              className="peer sr-only"
                            />
                            <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-1/2 flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                          2
                        </p>
                        <Paragraph
                          textColor="text-black-900"
                          textSize="text-sm"
                        >
                          Option
                        </Paragraph>
                      </div>
                      <div className="flex rounded-lg border-[1px] border-black-200">
                        <input
                          className="w-full border-none bg-white p-4"
                          placeholder="Write option here"
                          value={question.options[1].value}
                          onChange={(e) => {
                            const temp = e.target.value;
                            setQuestions((prevQuestions) => {
                              return prevQuestions.map((q, i) => {
                                if (i === index) {
                                  const updatedOptions = [...q.options];
                                  updatedOptions[1].value = temp;
                                  return { ...q, option: updatedOptions };
                                }
                                return q;
                              });
                            });
                            if (updateQuestions.length > 0) {
                              setUpdateQuestions((prevUpdateQuestions) => {
                                const existingQuestion =
                                  prevUpdateQuestions.find(
                                    (q) => q.id === question.id,
                                  );
                                if (!existingQuestion) {
                                  return [...prevUpdateQuestions, question];
                                }
                                return prevUpdateQuestions;
                              });
                            } else {
                              setUpdateQuestions([question]);
                            }
                          }}
                        ></input>
                        <div className="mr-4 flex items-center gap-2">
                          <Paragraph
                            extraClasses={["text-[12px]"]}
                            textColor="text-black-900"
                          >
                            Correct
                          </Paragraph>
                          <label className="inline-flex cursor-pointer items-center">
                            <input
                              type="checkbox"
                              value={question.options[1].id}
                              checked={
                                question.correctOptionId ===
                                question.options[1].id
                              }
                              onChange={(e) => {
                                const checked = e.target.value;
                                setQuestions((prevQuestions) => {
                                  return prevQuestions.map((q, i) => {
                                    if (i === index) {
                                      q.correctOptionId = checked;
                                    }
                                    return q;
                                  });
                                });
                                if (updateQuestions.length > 0) {
                                  setUpdateQuestions((prevUpdateQuestions) => {
                                    const existingQuestion =
                                      prevUpdateQuestions.find(
                                        (q) => q.id === question.id,
                                      );
                                    if (!existingQuestion) {
                                      return [...prevUpdateQuestions, question];
                                    }
                                    return prevUpdateQuestions;
                                  });
                                } else {
                                  setUpdateQuestions([question]);
                                }
                              }}
                              className="peer sr-only"
                            />
                            <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row gap-4">
                    <div className="flex w-1/2 flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                          3
                        </p>
                        <Paragraph
                          textColor="text-black-900"
                          textSize="text-sm"
                        >
                          Option
                        </Paragraph>
                      </div>
                      <div className="flex rounded-lg border-[1px] border-black-200">
                        <input
                          className="w-full border-none bg-white p-4"
                          placeholder="Write option here"
                          value={question.options[2].value}
                          onChange={(e) => {
                            const temp = e.target.value;
                            setQuestions((prevQuestions) => {
                              return prevQuestions.map((q, i) => {
                                if (i === index) {
                                  const updatedOptions = [...q.options];
                                  updatedOptions[2].value = temp;
                                  return { ...q, option: updatedOptions };
                                }
                                return q;
                              });
                            });
                            if (updateQuestions.length > 0) {
                              setUpdateQuestions((prevUpdateQuestions) => {
                                const existingQuestion =
                                  prevUpdateQuestions.find(
                                    (q) => q.id === question.id,
                                  );
                                if (!existingQuestion) {
                                  return [...prevUpdateQuestions, question];
                                }
                                return prevUpdateQuestions;
                              });
                            } else {
                              setUpdateQuestions([question]);
                            }
                          }}
                        ></input>
                        <div className="mr-4 flex items-center gap-2">
                          <Paragraph
                            extraClasses={["text-[12px]"]}
                            textColor="text-black-900"
                          >
                            Correct
                          </Paragraph>
                          <label className="inline-flex cursor-pointer items-center">
                            <input
                              type="checkbox"
                              value={question.options[2].id}
                              checked={
                                question.correctOptionId ===
                                question.options[2].id
                              }
                              onChange={(e) => {
                                const checked = e.target.value;
                                setQuestions((prevQuestions) => {
                                  return prevQuestions.map((q, i) => {
                                    if (i === index) {
                                      q.correctOptionId = checked;
                                    }
                                    return q;
                                  });
                                });
                                if (updateQuestions.length > 0) {
                                  setUpdateQuestions((prevUpdateQuestions) => {
                                    const existingQuestion =
                                      prevUpdateQuestions.find(
                                        (q) => q.id === question.id,
                                      );
                                    if (!existingQuestion) {
                                      return [...prevUpdateQuestions, question];
                                    }
                                    return prevUpdateQuestions;
                                  });
                                } else {
                                  setUpdateQuestions([question]);
                                }
                              }}
                              className="peer sr-only"
                            />
                            <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                    {question.options.length > 3 && (
                      <div className="flex w-1/2 flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                            4
                          </p>
                          <Paragraph
                            textColor="text-black-900"
                            textSize="text-sm"
                          >
                            Option
                          </Paragraph>
                        </div>

                        <div className="flex rounded-lg border-[1px] border-black-200">
                          <input
                            className="w-full border-none bg-white p-4"
                            placeholder="Write option here"
                            value={question.options[3].value}
                            onChange={(e) => {
                              const temp = e.target.value;
                              setQuestions((prevQuestions) => {
                                return prevQuestions.map((q, i) => {
                                  if (i === index) {
                                    const updatedOptions = [...q.options];
                                    updatedOptions[3].value = temp;
                                    return { ...q, option: updatedOptions };
                                  }
                                  return q;
                                });
                              });
                              if (updateQuestions.length > 0) {
                                setUpdateQuestions((prevUpdateQuestions) => {
                                  const existingQuestion =
                                    prevUpdateQuestions.find(
                                      (q) => q.id === question.id,
                                    );
                                  if (!existingQuestion) {
                                    return [...prevUpdateQuestions, question];
                                  }
                                  return prevUpdateQuestions;
                                });
                              } else {
                                setUpdateQuestions([question]);
                              }
                            }}
                          ></input>
                          <div className="mr-4 flex items-center gap-2">
                            <Paragraph
                              extraClasses={["text-[12px]"]}
                              textColor="text-black-900"
                            >
                              Correct
                            </Paragraph>
                            <label className="inline-flex cursor-pointer items-center">
                              <input
                                type="checkbox"
                                value={question.options[3].id}
                                checked={
                                  question.correctOptionId ===
                                  question.options[3].id
                                }
                                onChange={(e) => {
                                  const checked = e.target.value;
                                  setQuestions((prevQuestions) => {
                                    return prevQuestions.map((q, i) => {
                                      if (i === index) {
                                        q.correctOptionId = checked;
                                      }
                                      return q;
                                    });
                                  });
                                  if (updateQuestions.length > 0) {
                                    setUpdateQuestions(
                                      (prevUpdateQuestions) => {
                                        const existingQuestion =
                                          prevUpdateQuestions.find(
                                            (q) => q.id === question.id,
                                          );
                                        if (!existingQuestion) {
                                          return [
                                            ...prevUpdateQuestions,
                                            question,
                                          ];
                                        }
                                        return prevUpdateQuestions;
                                      },
                                    );
                                  } else {
                                    setUpdateQuestions([question]);
                                  }
                                }}
                                className="peer sr-only"
                              />
                              <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-3">
                    <Paragraph textColor="text-black-900" textSize="text-sm">
                      Explanation
                    </Paragraph>
                    <textarea
                      rows={4}
                      className="rounded-lg border-[1px] border-black-200 p-4"
                      placeholder="Write explanation here"
                      value={question.explanation}
                      onChange={(e) => {
                        setQuestions((prevQuestions) => {
                          const newQuestions = [...prevQuestions];
                          newQuestions[index].explanation = e.target.value;
                          return newQuestions;
                        });
                        if (updateQuestions.length > 0) {
                          setUpdateQuestions((prevUpdateQuestions) => {
                            const existingQuestion = prevUpdateQuestions.find(
                              (q) => q.id === question.id,
                            );
                            if (!existingQuestion) {
                              return [...prevUpdateQuestions, question];
                            }
                            return prevUpdateQuestions;
                          });
                        } else {
                          setUpdateQuestions([question]);
                        }
                      }}
                    ></textarea>
                  </div>
                </div>
              )}
            </div>
          ))}
          {newQuestions.length > 0 &&
            newQuestions.map((question, index) => {
              return (
                <div
                  className="w-full rounded-xl border-[1px] border-black-200 bg-white"
                  key={index + 1 + questions.length}
                >
                  <div className="flex items-center justify-between border-b-[1px] border-black-200 px-6 py-4">
                    <Paragraph textSize="text-xs" textColor="text-black-900">
                      Question {index + 1 + questions.length}
                    </Paragraph>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={"purple-ghost"}
                        type="button"
                        onClick={() => {
                          setNewOpen(true);
                          setNewId(index);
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
                            newShow[index + questions.length] =
                              !newShow[index + questions.length];
                            return newShow;
                          });
                        }}
                        round={true}
                        extraClasses={["!py-2 !px-2", "!border-0"]}
                      >
                        <ChevronUp
                          className={`${show ? "scale-y-[-1]" : ""}`}
                        />
                      </Button>
                    </div>
                  </div>
                  {show[index + questions.length] && (
                    <div className="flex w-full flex-col gap-8 px-6 py-8">
                      <textarea
                        className="rounded-xl border-[1px] border-black-200 bg-white p-4"
                        placeholder="Write question here"
                        value={question.content}
                        onChange={(e) => {
                          setNewQuestions((prevnewQuestions) => {
                            const newQuestions = [...prevnewQuestions];
                            newQuestions[index].content = e.target.value;
                            return newQuestions;
                          });
                        }}
                      ></textarea>
                      <div className="flex flex-col gap-3">
                        <Paragraph textSize="text-sm">Thumbnail</Paragraph>
                        <div className="flex w-32 justify-center rounded-xl border-[1px] border-black-200 py-8">
                          <input
                            type="file"
                            id={`question-image-${index + 1 + questions.length}`}
                            style={{ display: "none" }}
                            accept="image/*"
                            onChange={async (e) => {
                              if (e.target.files && e.target.files.length > 0) {
                                setLoading(true);
                                const file = e.target.files[0];
                                setNewQuestions((prevNewQuestions) => {
                                  const newQuestions = [...prevNewQuestions];
                                  newQuestions[index].imageName = file.name;
                                  return newQuestions;
                                });
                                const formData = new FormData();
                                formData.append("file", file);
                                const response = await uploadImage();
                                const data = JSON.parse(response);
                                axios
                                  .post(data.result.uploadURL, formData)
                                  .then((res) => {
                                    setLoading(false);
                                    const public_url = `https://imagedelivery.net/_MWrBY5587_qMUtnlhQCww/${data.result.id}/public`;
                                    setQuestions((prevQuestions) => {
                                      const newQuestions = [...prevQuestions];
                                      newQuestions[index].thumbnail =
                                        public_url;
                                      return newQuestions;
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
                            <label
                              htmlFor={`question-image-${index + 1 + questions.length}`}
                            >
                              Upload
                            </label>
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-row gap-4">
                        <div className="flex w-1/2 flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                              1
                            </p>
                            <Paragraph
                              textColor="text-black-900"
                              textSize="text-sm"
                            >
                              Option
                            </Paragraph>
                          </div>
                          <div className="flex rounded-lg border-[1px] border-black-200">
                            <input
                              className="w-full border-none bg-white p-4"
                              placeholder="Write option here"
                              value={question.options[0].content}
                              onChange={(e) => {
                                const temp = e.target.value;
                                setNewQuestions((prevnewQuestions) => {
                                  return prevnewQuestions.map((q, i) => {
                                    if (i === index) {
                                      const updatedOptions = [...q.options];
                                      updatedOptions[0].content = temp;
                                      return { ...q, option: updatedOptions };
                                    }
                                    return q;
                                  });
                                });
                              }}
                            ></input>
                            <div className="mr-4 flex items-center gap-2">
                              <Paragraph
                                extraClasses={["text-[12px]"]}
                                textColor="text-black-900"
                              >
                                Correct
                              </Paragraph>
                              <label className="inline-flex cursor-pointer items-center">
                                <input
                                  type="checkbox"
                                  checked={question.options[0].correct}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setNewQuestions((prevnewQuestions) => {
                                      return prevnewQuestions.map((q, i) => {
                                        if (i === index) {
                                          const updatedOptions = [...q.options];
                                          updatedOptions[0].correct = checked;
                                          updatedOptions[1].correct = false;
                                          updatedOptions[2].correct = false;
                                          updatedOptions[3].correct = false;
                                          return {
                                            ...q,
                                            option: updatedOptions,
                                          };
                                        }
                                        return q;
                                      });
                                    });
                                  }}
                                  className="peer sr-only"
                                />
                                <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="flex w-1/2 flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                              2
                            </p>
                            <Paragraph
                              textColor="text-black-900"
                              textSize="text-sm"
                            >
                              Option
                            </Paragraph>
                          </div>
                          <div className="flex rounded-lg border-[1px] border-black-200">
                            <input
                              className="w-full border-none bg-white p-4"
                              placeholder="Write option here"
                              value={question.options[1].content}
                              onChange={(e) => {
                                const temp = e.target.value;
                                setNewQuestions((prevnewQuestions) => {
                                  return prevnewQuestions.map((q, i) => {
                                    if (i === index) {
                                      const updatedOptions = [...q.options];
                                      updatedOptions[1].content = temp;
                                      return { ...q, option: updatedOptions };
                                    }
                                    return q;
                                  });
                                });
                              }}
                            ></input>
                            <div className="mr-4 flex items-center gap-2">
                              <Paragraph
                                extraClasses={["text-[12px]"]}
                                textColor="text-black-900"
                              >
                                Correct
                              </Paragraph>
                              <label className="inline-flex cursor-pointer items-center">
                                <input
                                  type="checkbox"
                                  checked={question.options[1].correct}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setNewQuestions((prevnewQuestions) => {
                                      return prevnewQuestions.map((q, i) => {
                                        if (i === index) {
                                          const updatedOptions = [...q.options];
                                          updatedOptions[1].correct = checked;
                                          updatedOptions[0].correct = false;
                                          updatedOptions[2].correct = false;
                                          updatedOptions[3].correct = false;
                                          return {
                                            ...q,
                                            option: updatedOptions,
                                          };
                                        }
                                        return q;
                                      });
                                    });
                                  }}
                                  className="peer sr-only"
                                />
                                <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-row gap-4">
                        <div className="flex w-1/2 flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                              3
                            </p>
                            <Paragraph
                              textColor="text-black-900"
                              textSize="text-sm"
                            >
                              Option
                            </Paragraph>
                          </div>
                          <div className="flex rounded-lg border-[1px] border-black-200">
                            <input
                              className="w-full border-none bg-white p-4"
                              placeholder="Write option here"
                              value={question.options[2].content}
                              onChange={(e) => {
                                const temp = e.target.value;
                                setNewQuestions((prevnewQuestions) => {
                                  return prevnewQuestions.map((q, i) => {
                                    if (i === index) {
                                      const updatedOptions = [...q.options];
                                      updatedOptions[2].content = temp;
                                      return { ...q, option: updatedOptions };
                                    }
                                    return q;
                                  });
                                });
                              }}
                            ></input>
                            <div className="mr-4 flex items-center gap-2">
                              <Paragraph
                                extraClasses={["text-[12px]"]}
                                textColor="text-black-900"
                              >
                                Correct
                              </Paragraph>
                              <label className="inline-flex cursor-pointer items-center">
                                <input
                                  type="checkbox"
                                  checked={question.options[2].correct}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setNewQuestions((prevnewQuestions) => {
                                      return prevnewQuestions.map((q, i) => {
                                        if (i === index) {
                                          const updatedOptions = [...q.options];
                                          updatedOptions[2].correct = checked;
                                          updatedOptions[0].correct = false;
                                          updatedOptions[1].correct = false;
                                          updatedOptions[3].correct = false;
                                          return {
                                            ...q,
                                            option: updatedOptions,
                                          };
                                        }
                                        return q;
                                      });
                                    });
                                  }}
                                  className="peer sr-only"
                                />
                                <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="flex w-1/2 flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <p className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-white">
                              4
                            </p>
                            <Paragraph
                              textColor="text-black-900"
                              textSize="text-sm"
                            >
                              Option
                            </Paragraph>
                          </div>
                          <div className="flex rounded-lg border-[1px] border-black-200">
                            <input
                              className="w-full border-none bg-white p-4"
                              placeholder="Write option here"
                              value={question.options[3].content}
                              onChange={(e) => {
                                const temp = e.target.value;
                                setNewQuestions((prevnewQuestions) => {
                                  return prevnewQuestions.map((q, i) => {
                                    if (i === index) {
                                      const updatedOptions = [...q.options];
                                      updatedOptions[3].content = temp;
                                      return { ...q, option: updatedOptions };
                                    }
                                    return q;
                                  });
                                });
                              }}
                            ></input>
                            <div className="mr-4 flex items-center gap-2">
                              <Paragraph
                                extraClasses={["text-[12px]"]}
                                textColor="text-black-900"
                              >
                                Correct
                              </Paragraph>
                              <label className="inline-flex cursor-pointer items-center">
                                <input
                                  type="checkbox"
                                  checked={question.options[3].correct}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setNewQuestions((prevnewQuestions) => {
                                      return prevnewQuestions.map((q, i) => {
                                        if (i === index) {
                                          const updatedOptions = [...q.options];
                                          updatedOptions[3].correct = checked;
                                          updatedOptions[0].correct = false;
                                          updatedOptions[1].correct = false;
                                          updatedOptions[2].correct = false;
                                          return {
                                            ...q,
                                            option: updatedOptions,
                                          };
                                        }
                                        return q;
                                      });
                                    });
                                  }}
                                  className="peer sr-only"
                                />
                                <div className="dark:peer-focus:ring-blue-800 dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer relative h-6 w-12 rounded-full bg-black-200 after:absolute after:start-[4px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-black-400 after:transition-all after:content-[''] peer-checked:bg-purple-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:after:bg-white"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3">
                        <Paragraph
                          textColor="text-black-900"
                          textSize="text-sm"
                        >
                          Explanation
                        </Paragraph>
                        <textarea
                          rows={4}
                          className="rounded-lg border-[1px] border-black-200 p-4"
                          placeholder="Write explanation here"
                          value={question.explanation}
                          onChange={(e) => {
                            setNewQuestions((prevnewQuestions) => {
                              const newnewQuestions = [...prevnewQuestions];
                              newnewQuestions[index].explanation =
                                e.target.value;
                              return newnewQuestions;
                            });
                          }}
                        ></textarea>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
        <div className="flex justify-start">
          <Button
            type="button"
            onClick={() => {
              setNewQuestions((prev) => [...prev, questionTemplate]);
              setShow((prev) => [...prev, true]);
            }}
            variant={"purple-ghost"}
            extraClasses={["text-center", "!px-4", "m-0"]}
          >
            <CirclePlus /> Add Question
          </Button>
        </div>
      </div>
    </div>
  );
};
