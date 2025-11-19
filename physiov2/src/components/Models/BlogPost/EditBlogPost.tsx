"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { uploadImage } from "@/db/Quiz";
import { editBlogPost, publishEditBlogPost } from "@/db/Blog";
import { SpinnerModal } from "@/components/Modal/SpinnerModal";
import dynamic from "next/dynamic";
import { StylesConfig } from "react-select";
import axios from "axios";
// import WysiwygEditor from "@/components/Common/Editor";
import {
  EditorState,
  convertToRaw,
  RawDraftContentState,
  convertFromRaw,
} from "draft-js";
import { FullBlogPost } from "@/db/types";

const Editor = dynamic(
  () => import("react-draft-wysiwyg").then((mod) => mod.Editor),
  { ssr: false },
);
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

interface EditBlogPostProps {
  blog: FullBlogPost;
  categories: {
    id: string;
    name: string;
  }[];
}
export const EditBlogPost = ({ blog, categories }: EditBlogPostProps) => {
  if (typeof window !== "undefined") {
    require("react-draft-wysiwyg/dist/react-draft-wysiwyg.css");
    require("./editor.scss");
  }

  const [title, setTitle] = useState("");
  const [readTime, setReadTime] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailURL, setThumbnailURL] = useState("");
  const [pills, setPills] = useState<{ value: string; label: string }[]>([]);
  const [editorState, setEditorState] = useState(() =>
    EditorState.createEmpty(),
  );
  const [content, setContent] = useState<RawDraftContentState>();

  const options: optionProps[] = [];
  for (let i = 0; i < categories.length; i++) {
    options.push({
      value: categories[i].id,
      label: categories[i].name,
    });
  }

  useEffect(() => {
    setTitle(blog.content.title);
    setDescription(blog.content.description || "");
    setThumbnail(blog.content.thumbnail?.url || "");
    setThumbnailURL(blog.content.thumbnail?.url || "");
    setReadTime(blog.readingTime);
    setPills(() => {
      let temp: { value: string; label: string }[] = [];
      for (let i = 0; i < blog.content.categories.length; i++) {
        temp.push({
          value: blog.content.categories[i].id,
          label: blog.content.categories[i].name,
        });
      }
      return temp;
    });
    const contentState = convertFromRaw(blog.body as RawDraftContentState);
    const newEditorState = EditorState.createWithContent(contentState);
    setEditorState(newEditorState);
  }, [
    blog.body,
    blog.readingTime,
    blog.content.title,
    blog.content.description,
    blog.content.thumbnail,
    blog.content.categories,
  ]);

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

  const onEditorStateChange = (newEditorState: EditorState) => {
    setEditorState(newEditorState);
    const currentContent = newEditorState.getCurrentContent();
    const rawContent = convertToRaw(currentContent);
    setContent(rawContent);
  };

  const handleDraft = async () => {
    setLoading(true);
    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }
    if (content) {
      await editBlogPost(
        blog.id,
        title,
        readTime,
        description,
        thumbnail,
        content,
        temp.map((pillId) => ({ id: pillId })),
      );
    }
    setLoading(false);
  };

  const handlePublish = async () => {
    setLoading(true);
    let temp: string[] = [];
    for (let i = 0; i < pills.length; i++) {
      temp.push(pills[i].value);
    }
    if (content) {
      await publishEditBlogPost(
        blog.id,
        title,
        readTime,
        description,
        thumbnail,
        content,
        temp.map((pillId) => ({ id: pillId })),
      );
    }
    setLoading(false);
  };

  return (
    <div className="mb-8 mt-7">
      <SpinnerModal isOpen={loading} />
      <AdminInstanceHeading title="Edit Blog">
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
      <div className="flex flex-col gap-8">
        <div className="mt-8 flex gap-5">
          <div className="flex w-80 flex-col gap-3">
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
          <Paragraph textColor="text-black-900">Title</Paragraph>
          <input
            className="rounded-xl border-[1px] border-black-200 bg-white p-4"
            placeholder="Select category"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          ></input>
        </div>
        <div className="flex gap-5">
          <div className="flex w-1/2 flex-col gap-3">
            <Paragraph textColor="text-black-900">Category</Paragraph>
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
          </div>
          <div className="flex w-1/2 flex-col gap-3">
            <Paragraph textColor="text-black-900">
              Read time (in mins)
            </Paragraph>
            <input
              className="rounded-xl border-[1px] border-black-200 p-4"
              type="number"
              value={readTime}
              onChange={(e) => setReadTime(parseInt(e.target.value))}
            ></input>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Short description</Paragraph>
          <textarea
            id="description"
            rows={2}
            className="rounded-lg border-[1px] border-black-200 p-4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Content</Paragraph>
          <div className="flex rounded-xl border-[1px] border-black-200">
            <Editor
              editorClassName="editor-class"
              wrapperClassName="wrapper-class"
              toolbarClassName="toolbar-class"
              editorState={editorState}
              onEditorStateChange={onEditorStateChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
