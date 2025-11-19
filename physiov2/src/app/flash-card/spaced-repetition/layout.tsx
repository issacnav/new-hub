import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import InstanceLayout from "@/components/Layout/TopLevel/InstanceLayout";
import { TopNav } from "@/components/Navigation/TopNav/TopNav";

export default function Instance({ children }: { children: React.ReactNode }) {
    return (
        <InstanceLayout title="Spaced Repetition" returnTo="/flash-card">
            <div className="h-full w-full bg-black-100">
                <FullWidthSection extraClasses={["bg-black-100", "p-0", "relative"]}>
                    {/* <AnimationLink prefetch={true} className={"absolute inset-4"} href={`/flash-card/${deck.deck.content.slug}/${getPreviousCardFromDeckStore(deck.userConfig, props.params.id)}`}>Back</AnimationLink>
                <AnimationLink prefetch={true} className={"absolute inset-4 left-8"} href={`/flash-card/${deck.deck.content.slug}/${getNextCardFromDeckStore(deck.userConfig, props.params.id)}`}>Next</AnimationLink> */}
                    <div className="mx-auto flex w-full flex-col gap-8 py-8 md:w-[774px] xl:w-[1200px]">
                        {children}
                    </div>
                </FullWidthSection>
            </div>
        </InstanceLayout >
    )
}
