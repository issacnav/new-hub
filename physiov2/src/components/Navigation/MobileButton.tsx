import { cn } from "@/utils/className";
import { Paragraph } from "../Native/Paragraph/Paragraph";

export function MobileButton({ isOpen, toggle = () => {}, onClick=() => {} }: { isOpen: boolean, toggle?: () => void, onClick?: () => void }) {
    return (
        <div className="flex md:hidden gap-2 items-center">
            <Paragraph textSize="text-base" textColor="text-purple-500" extraClasses={["mobile-button-text font-medium!", isOpen ? "open" : ""]}>Menu</Paragraph>
            <div className={cn("md:hidden cursor-pointer mobile-button", isOpen ? 'open' : '')} onClick={() => {toggle(); onClick();}}>
                <div />
                <div />
                <div />
            </div>
        </div>
    )
}