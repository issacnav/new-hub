'use client';
import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export interface NavLinkProps extends React.HTMLAttributes<HTMLLIElement> {
    href: string, 
    label: string | React.ReactNode,
    dropDown?: React.ReactNode,
    isMobile?: boolean, 
    isChild?: boolean,
    onNavigate?: () => void
}

export const NavLink = ({ href, label, isMobile = false, isChild = false, onNavigate, dropDown, ...props }: NavLinkProps ) => {
    const pathname = usePathname();
    const isActive = (href.length > 0 && href !== '#')
        ? href.length > 1 
            ? pathname.startsWith(href)
            : pathname === href
        : false;
    // console.log(isActive, pathname, href);
    const baseClassName = "transition-all duration-300 flex items-center justify-center"
    const desktopClassName = useMemo(() => ([baseClassName, "h-full text-xs text-center px-2", isActive ? "shadow-underline" : href !== '#' ? "hover:text-purple-900 hover:font-bold" : ""]), [isActive, href]);
    const mobileClassName = useMemo(() => ([baseClassName, "h-fit", isChild ? "text-sm" : "text-lg", isActive ? "text-purple-900 font-bold" : href !== '#' ? "hover:text-purple-500 hover:font-bold" : ""]), [isChild, isActive, href]);
    const classToUse = useMemo(() => isMobile ? mobileClassName : desktopClassName, [isMobile, desktopClassName, mobileClassName]);
    
    const handleOnNavigate = () => {
        if (onNavigate) {
            onNavigate();
        }
    }
    
    return (
        <li {...props} className={cn("flex items-center ", isChild ? "w-fit justify-center -mt-4" : "h-full w-full justify-start", dropDown? " relative": "")}><Link href={href} className={cn(jakartaFont.className, classToUse, "whitespace-nowrap")} onClick={handleOnNavigate}>{label}</Link>{dropDown}</li>
    )
}