"use client";

import { signOutAction } from "@/actions/Auth";
import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { HeadingOne } from "@/components/Native/Heading/HeadingOne";
import { logout } from "@/db/User/actions";
import { redirect, useRouter } from "next/navigation";
import { useEffect } from "react";

export const LogoutInside = () => {
  const router = useRouter();
  useEffect(() => {

    const go = async () => {
      await signOutAction({user: false}, new FormData())
      const timeout = setTimeout(() => {
        router.push("/");
      }, 2000);

      return () => {
        clearTimeout(timeout);
      }
    }

    go();
  }, [router]);

  return (
    <FullWidthSection extraClasses={["bg-black-100", "h-full"]}>
      <ContainedWidthSection extraClasses={["group/search", "h-full"]}>
        <HeadingOne >Logging You Out</HeadingOne>
      </ContainedWidthSection>
    </FullWidthSection>
  );
};
