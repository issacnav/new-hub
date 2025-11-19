import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { validateSession } from "@/db/User/actions";
import { Link } from "lucide-react";
import { redirect } from "next/navigation";

export default async function FlashCardSettingPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const user = await validateSession();

  if (!user) {
    return redirect(
      `/sign-in?next=/flash-card/${encodeURIComponent(slug)}/duplicate`,
    );
  }

  return (
    <form className="flex flex-col items-center justify-center gap-4 bg-black-100 align-top">
      <div className="flex flex-row items-start justify-between gap-4 rounded-2xl bg-purple-900 p-10">
        <div className="basis-4/5">
          <HeadingFour extraClasses={["text-white"]}>
            Import from Anki | Duplicate from Anki
          </HeadingFour>
          <Paragraph textColor="text-white">
            Duplicating flashcards can enhance your study routine by reinforcing
            memory through repeated exposure, allowing for variations in
            learning content, and focusing on challenging areas.
          </Paragraph>
        </div>
        <div className="flex basis-1/5 flex-col items-center gap-4">
          <Button
            type="submit"
            variant="white"
            extraClasses={["grow !w-full flex justify-center"]}
          >
            Start
          </Button>
          <Link
            href="/about/spaced-repetition#watch"
            className="whitespace-nowrap text-sm font-bold text-white"
          >
            Watch Tutorial
          </Link>
        </div>
      </div>
      <div className="flex h-fit w-full flex-row items-start justify-between gap-4 rounded-2xl bg-white p-10">
        <div className="field">
          <HeadingFive>When is your Exam?</HeadingFive>
        </div>
      </div>
    </form>
  );
}
