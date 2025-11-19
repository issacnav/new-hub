"use client";

import dynamic from "next/dynamic";
const Editor = dynamic(
  () => import("react-draft-wysiwyg").then((mod) => mod.Editor),
  { ssr: false },
);

const WysiwygEditor = () => {
  if (typeof window !== "undefined") {
    require("react-draft-wysiwyg/dist/react-draft-wysiwyg.css");
    require("./editor.scss");
  }

  return (
    <div className="flex rounded-xl border-[1px] border-black-200">
      <Editor
        editorClassName="editor-class"
        wrapperClassName="wrapper-class"
        toolbarClassName="toolbar-class"
      />
    </div>
  );
};

export default WysiwygEditor;
