
import { cn } from "@/utils/className";
import Image from "next/image";

export function AvatarButton({ image, name, isOpen, toggle = () => { }, onClick = () => { } }: { isOpen: boolean, toggle?: () => void, onClick?: () => void, image?: string, name: string }) {
    return (
        // <div className="flex md:hidden gap-2 items-center">
        //     <Paragraph textSize="text-base" textColor="text-purple-500" extraClasses={["mobile-button-text font-medium!", isOpen ? "open" : ""]}>Menu</Paragraph>
        //     <div className={cn("md:hidden cursor-pointer mobile-button", isOpen ? 'open' : '')} onClick={() => {toggle(); onClick();}}>
        //         <div />
        //         <div />
        //         <div />
        //     </div>
        // </div>
        <div className={cn("avatar-button", isOpen ? 'open' : '')} onClick={() => { toggle(); onClick(); }}>
            <div
                className="rounded-full overflow-hidden relative flex items-center justify-center bg-purple-500"

            >
                {image ? (
                    <Image src={image} alt="user-image" layout="fill" priority className="absolute inset-0 object-cover bg-center" />
                ) : (
                    <p className="text-white">{(name ?? "U").substring(0, 1)}</p>
                )}

            </div>

            {/* {image ? (
                <Image src={image} alt="user-image" layout="fill" priority className="absolute inset-0 object-cover bg-center" />
            ) : (
                <p>{name.substring(0, 1)}</p>
            )} */}
            <div className={cn("md:hidden cursor-pointer mobile-button open")} onClick={() => { toggle(); onClick(); }}>
                <div />
                <div />
                <div />
            </div>
        </div>
    )
}