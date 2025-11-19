import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { HeadingTwo } from "@/components/Native/Heading/HeadingTwo";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Mail } from "lucide-react";
import Image from "next/image";

export const Footer = () => {
  return (
    <div className="hidden w-full bg-purple-500 lg:block">
      <Image
        src="/images/vector.svg"
        width={1024}
        height={67}
        alt="vector"
        className="ml-16"
      ></Image>
      <ContainedWidthSection
        extraClasses={[
          "bg-transparent",
          "flex",
          "flex-col",
          "gap-6",
          "justify-center",
          "items-center",
          "px-16",
          "pt-10",
          "pb-20",
        ]}
      >
        <div className="flex w-full">
          <div className="w-1/2">
            <HeadingTwo extraClasses={["text-white"]}>
              Make physiohub your learning partner
            </HeadingTwo>
            <div className="mt-8 flex gap-2">
              <Mail color="white" />
              <Paragraph textSize="text-xs" textColor="text-white">
                mail@example.com
              </Paragraph>
            </div>
          </div>
          <div className="flex w-1/2">
            <div className="flex w-1/2 flex-col gap-8">
              <Paragraph textColor="text-white">Quick Links</Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                About
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Flash Cards
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Quiz
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Blog
              </Paragraph>
            </div>
            <div className="flex w-1/2 flex-col gap-8">
              <Paragraph textColor="text-white">Extra Links</Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Customer Support
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Privacy Policy
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Terms & Conditions
              </Paragraph>
              <Paragraph textSize="text-xs" textColor="text-white">
                Blog
              </Paragraph>
            </div>
          </div>
        </div>
        <div className="mt-16 flex w-full justify-between border-t-2 border-white py-8">
          <Paragraph textColor="text-white" textSize="text-xs">
            @ Copyright 2024, All Rights Reserved
          </Paragraph>
          <div className="flex gap-4">
            <Paragraph textColor="text-white" textSize="text-xs">
              Facebook
            </Paragraph>
            <Paragraph textColor="text-white" textSize="text-xs">
              Instagram
            </Paragraph>
            <Paragraph textColor="text-white" textSize="text-xs">
              X
            </Paragraph>
          </div>
        </div>
      </ContainedWidthSection>
    </div>
  );
};
