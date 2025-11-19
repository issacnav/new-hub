import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <FullWidthSection extraClasses={["bg-black-100 h-full"]}>
            {children}
        </FullWidthSection>
    )
}