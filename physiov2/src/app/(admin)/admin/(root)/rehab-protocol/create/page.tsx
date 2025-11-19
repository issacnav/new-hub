import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { findQuizById } from "@/db/Quiz";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { getUniqueQuiz } from "@/db/actions/quiz.actions";
import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import WysiwygEditor from "@/components/Common/Editor";

export default async function CreatePage() {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/quiz/create`);
  }

  return (
    <div className="mb-8 mt-7">
      <AdminInstanceHeading title="Create Quiz">
        <Button
          type="link"
          href="/draft"
          variant={"purple-ghost"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Save as draft
        </Button>
        <Button
          type="link"
          href=""
          variant={"purple"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Publish
        </Button>
      </AdminInstanceHeading>
      <div className="mt-8 h-[1px] w-full bg-black-200"></div>
      <div className="flex flex-col gap-8">
        <div className="mt-8 flex gap-5">
          <div className="flex w-3/4 flex-col gap-3">
            <Paragraph textColor="text-black-900">Cover Photo</Paragraph>
            <div className="flex h-64 w-full items-center justify-center rounded-xl border-[1px] border-black-200 bg-white">
              <div className="flex flex-col items-center gap-3">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Recommended Ratio: 1500 x 500
                </Paragraph>
                <Button
                  type="link"
                  href="/"
                  variant={"purple-ghost"}
                  extraClasses={["text-center", "!px-4"]}
                >
                  Add Question
                </Button>
              </div>
            </div>
          </div>
          <div className="flex w-1/4 flex-col gap-3">
            <Paragraph textColor="text-black-900">Thumbnail</Paragraph>
            <div className="flex h-64 w-full items-center justify-center rounded-xl border-[1px] border-black-200 bg-white">
              <div className="flex flex-col items-center gap-3">
                <Paragraph textSize="text-xs" textColor="text-black-900">
                  Recommended Ratio: 1500 x 1300
                </Paragraph>
                <Button
                  type="link"
                  href="/"
                  variant={"purple-ghost"}
                  extraClasses={["text-center", "!px-4"]}
                >
                  Add Question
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
          ></input>
        </div>
        <div className="flex gap-5">
          <div className="flex w-1/2 flex-col gap-3">
            <Paragraph textColor="text-black-900">Category</Paragraph>
            <select
              id="countries"
              className="rounded-xl border-[1px] border-black-200 bg-white p-2"
            >
              <option value="" selected disabled hidden>
                Select category
              </option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
          <div className="flex w-1/2 flex-col gap-3">
            <Paragraph textColor="text-black-900">
              Read time (in mins)
            </Paragraph>
            <input className="rounded-xl border-[1px] border-black-200 p-4"></input>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Paragraph textColor="text-black-900">Content</Paragraph>
          <WysiwygEditor />
        </div>
      </div>
    </div>
  );
}
