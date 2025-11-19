import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { cn } from "@/utils/className";
import Image from "next/image";
import Link from "next/link";
import { DropDownMenu } from "./DropDownMenu";
import { LogoIcon } from "@/components/Icons/LogoIcon";

const TopNavLink = ({
  extraClassNames = [],
  children,
}: {
  extraClassNames?: string[];
  children: React.ReactNode;
}) => {
  return <li className={cn(["group/link", ...extraClassNames])}>{children}</li>;
};

const TopNavMenu = ({
  extraClassNames = [],
  children,
}: {
  extraClassNames?: string[];
  children: React.ReactNode;
}) => {
  return (
    <ul
      className={cn([
        "flex",
        "flex-row",
        "gap-6",
        "items-center",
        ...extraClassNames,
      ])}
    >
      {children}
    </ul>
  );
};

export const TopNav = ({
  user,
}: {
  user?: { id: string; name: string } | null;
}) => {
  return (
    <header className="top-nav px-4 py-4 group-has-[.top-nav]/auth:fixed group-has-[.top-nav]/auth:left-0 group-has-[.top-nav]/auth:right-0 group-has-[.top-nav]/auth:border-b-2 group-has-[.top-nav]/auth:border-black-200 group-has-[.top-nav]/auth:bg-white group-has-[.top-nav]/dashboard:bg-blue-500 group-has-[.top-nav]/marketing:bg-transparent">
      <div className="mx-auto flex max-w-screen-xl flex-row items-center justify-between">
        <Link href="/">
          <Image src="/logo/logo.svg" alt="logo" width={145} height={33} />
        </Link>
        <TopNavMenu>
          <TopNavLink>
            <Link href="/">Home</Link>
          </TopNavLink>
          <DropDownMenu label="MCQ's">
            <div className="flex h-full w-full select-none flex-col justify-end gap-4 rounded-md bg-gradient-to-b from-green-500/40 to-green-500 p-6 no-underline outline-none focus:shadow-md">
              <LogoIcon />
              <HeadingFive>MCQ&apos;s</HeadingFive>
              <Paragraph textSize="text-xs">
                Master key concepts efficiently with our focused and
                comprehensive multiple-choice questions (MCQs).
              </Paragraph>
            </div>
            <div className="flex flex-col justify-between">
              <Link
                href="/quiz"
                className="flex h-full w-full flex-col items-start justify-center"
              >
                <HeadingFive>Quiz</HeadingFive>
                <Paragraph
                  textSize="text-xs"
                  textColor="text-black-500"
                  extraClasses={["line-clamp-2"]}
                >
                  Challenge your knowledge and have fun with our interactive
                  quizzes.
                </Paragraph>
              </Link>
              <Link
                href="/flash-card"
                className="h-full w-full flex-col items-start justify-center"
              >
                <HeadingFive>Flash Card</HeadingFive>
                <Paragraph
                  textSize="text-xs"
                  textColor="text-black-500"
                  extraClasses={["line-clamp-2"]}
                >
                  View the cards with images and learn more about your body.
                </Paragraph>
              </Link>
              <Link
                href="/mock-test"
                className="h-full w-full flex-col items-start justify-center"
              >
                <HeadingFive>Mock Test</HeadingFive>
                <Paragraph
                  textSize="text-xs"
                  textColor="text-black-500"
                  extraClasses={["line-clamp-2"]}
                >
                  Sharpen your skills and boost confidence with our rigorous
                  mock tests.
                </Paragraph>
              </Link>
            </div>
          </DropDownMenu>
          <DropDownMenu label="Articles">
            <div className="flex h-full w-full select-none flex-col justify-end gap-4 rounded-md bg-gradient-to-b from-purple-500/40 to-purple-500 p-6 no-underline outline-none focus:shadow-md">
              <LogoIcon />
              <HeadingFive>Articles</HeadingFive>
              <Paragraph textSize="text-xs">
                Explore a world of knowledge and insights in our diverse and
                engaging articles collection.
              </Paragraph>
            </div>
            <div className="flex flex-col justify-between">
              <Link
                href="/blog"
                className="flex h-full w-full flex-col items-start justify-center"
              >
                <HeadingFive>Our Blogs</HeadingFive>
                <Paragraph
                  textSize="text-xs"
                  textColor="text-black-500"
                  extraClasses={["line-clamp-2"]}
                >
                  Stay informed with our insightful review of recent advances in
                  the field.
                </Paragraph>
              </Link>
              <Link
                href="/rehab"
                className="h-full w-full flex-col items-start justify-center"
              >
                <HeadingFive>Rehab Protocols</HeadingFive>
                <Paragraph
                  textSize="text-xs"
                  textColor="text-black-500"
                  extraClasses={["line-clamp-2"]}
                >
                  Discover healing through our effective and tailored rehab
                  protocol.
                </Paragraph>
              </Link>
            </div>
          </DropDownMenu>
          <TopNavLink>
            <Link href="/">About Us</Link>
          </TopNavLink>
          <TopNavLink>
            <Link href="/">Contact</Link>
          </TopNavLink>
        </TopNavMenu>
        <TopNavMenu>
          {user ? (
            <TopNavLink>
              <Link
                href="/logout"
                className="flex flex-row items-center justify-center rounded border-2 border-black-500 p-2 text-black-500 transition-all duration-300 hover:bg-black-500 hover:text-white"
              >
                Logout
              </Link>
            </TopNavLink>
          ) : (
            <>
              <TopNavLink>
                <Link
                  href="/sign-up"
                  className="flex flex-row items-center justify-center rounded border-2 border-transparent p-2 text-black-500 transition-all duration-300 hover:border-black-500"
                >
                  Join
                </Link>
              </TopNavLink>
              <TopNavLink>
                <Link
                  href="/sign-in"
                  className="flex flex-row items-center justify-center rounded border-2 border-black-500 p-2 text-black-500 transition-all duration-300 hover:bg-black-500 hover:text-white"
                >
                  Sign In
                </Link>
              </TopNavLink>
            </>
          )}
        </TopNavMenu>
      </div>
    </header>
  );
};
