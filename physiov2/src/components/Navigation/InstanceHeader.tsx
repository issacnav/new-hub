'use client';

import { Button } from "../Native/Button/Button";
import { EllipsisVerticalIcon, XIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useUserContext } from "@/components/Providers/UserProvider";
import { usePathname, useRouter } from "next/navigation";
import { Paragraph } from "../Native/Paragraph/Paragraph";
import { Post, convertDatesToStrings } from "@/utils/date";

interface InstanceHeaderProps {
    title: string;
    returnTo?: string;
    goBack?: boolean;
}

export function InstanceHeader({ title, returnTo = '/', goBack = false }: InstanceHeaderProps) {
    const userContext = useUserContext();
    const router = useRouter();

    const handleOnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        router.back();
    }

    return (
        <header className="h-fit bg-white fixed top-0 left-0 right-0 z-[998] flex flex-col md:flex-row items-center justify-between mx-auto max-w-screen-2xl">
            <div className="h-[64px] md:h-[81px] min-w-80 gap-4 px-4 flex items-center justify-between w-full border-purple-200 border-b-2 border-solid md:border-none">
                <Link href="/" className="w-1/3">
                    <Image src="/logo/logo-small.svg" alt="logo" width={15.9} height={16.82} priority className="md:hidden" />
                    <Image src="/logo/logo.svg" alt="logo" width={145} height={33} priority className="hidden md:block" />
                </Link>
                <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 w-2/3">
                    <Paragraph textSize="text-base" extraClasses={["w-full items-center flex justify-center font-medium whitespace-nowrap hidden sm:block"]}>{title}</Paragraph>
                    <div className="flex flex-row items-center justify-end gap-4">
                        {userContext.user
                            ? (
                                <Link className="rounded-full w-[54px] h-[54px] overflow-hidden relative" href="/account">
                                    {userContext.user.image ? (
                                        <Image src={userContext.user.image} alt="user-image" layout="fill" priority className="absolute inset-0 object-cover bg-center" />
                                    ) : (
                                        <p>{(userContext.user.name ?? "U").substring(0, 1)}</p>
                                    )}
                                </Link>)
                            : (
                                <>
                                    <Button type="link" variant="white" href="/sign-up">Join</Button>
                                    <Button type="link" variant="white-ghost" href="/sign-in">Sign In</Button>
                                </>
                            )}
                        {
                            goBack
                                ? (
                                    <button type="button" onClick={handleOnClick} title="Go Back">
                                        <XIcon />
                                    </button>
                                )
                                : (

                                    <Link href={returnTo}>
                                        <XIcon />
                                    </Link>
                                )
                        }

                    </div>

                </div>
            </div>
        </header>
    )
}


