import { DeckFrom } from "@/components/Models/Deck/DeckForm";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";

export default function FlashCardSettingPage() {
  return (
    <div className="align-to mx-auto flex max-w-[1280px] flex-col justify-center">
      <div className="flex w-full justify-between bg-purple-900 p-14">
        <div>
          <HeadingFour extraClasses={["text-white"]}>
            Import from Anki | Duplicate from Anki
          </HeadingFour>
          <Paragraph textSize="text-sm" textColor="text-white">
            Duplicating flashcards can enhance your study routine by reinforcing
            memory through repeated exposure, allowing for variations in
            learning content, and focusing on challenging areas.
          </Paragraph>
        </div>
        <div>
          <Button type="submit" variant="white" wide={true}>
            Create
          </Button>
          <Button type="link" href="" variant="white-ghost" wide={true}>
            Import From Anki
          </Button>
        </div>
      </div>
      <HeadingThree>Basic Info</HeadingThree>

      <DeckFrom init={{}} />
    </div>
  );
}
