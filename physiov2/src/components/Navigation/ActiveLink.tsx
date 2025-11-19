'use client';

import { cn } from "@/utils/className";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const ActiveLink = ({ children, href, baseClass, activeClass }: { children: React.ReactNode, href: string, baseClass: string, activeClass: string }) => {
    const pathname = usePathname()
    return (
        <Link href={href} className={cn(baseClass, pathname === href ? activeClass : "")} >
            {children}
        </Link >
    )
};