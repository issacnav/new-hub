"use client";

import { Button } from "../Native/Button/Button";
import React, { PropsWithChildren, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/className";
import { NavLink } from "./NavLink";
import { links } from "@/constants/navigation";
import { useUserContext } from "@/components/Providers/UserProvider";
import { usePathname } from "next/navigation";
import { Paragraph } from "../Native/Paragraph/Paragraph";
import { MobileButton } from "./MobileButton";
import { SignOutButton } from "../Auth/Buttons/LogoutButton";
import {
  ChevronDownIcon,
  MessageSquareIcon,
  MessageSquareTextIcon,
  SquareGanttChartIcon,
  SquareIcon,
  ShieldQuestion,
  CreditCard,
  BookOpenCheck,
  Newspaper,
  Crown,
} from "lucide-react";
import { jakartaFont } from "@/fonts/jakarta";
import { AvatarButton } from "./AvatarButton";
import Dropdown from "../Common/Dropdown";

interface DropDownProps {
  position?: React.CSSProperties;
  isOpen: boolean;
}

function DropDown({
  position,
  isOpen,
  children,
}: PropsWithChildren<DropDownProps>) {
  useEffect(() => {
    // console.log("isOpen", isOpen);
  }, [isOpen]);
  return (
    <div
      className={cn("dropdown", isOpen ? "open" : "")}
      style={{ ...position }}
    >
      {children}
    </div>
  );
}

const dropDownTypes = ["mcq", "article", "user"] as const;
type DropDownTypes = (typeof dropDownTypes)[number];

export function MarketingHeader() {
  const pathName = usePathname();
  const userContext = useUserContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [chosenMenu, setChosenMenu] = useState<"main" | "user">("main");
  const [isMcqDropdownOpen, setIsMcqDropdownOpen] = useState(false);
  const [mcqCloseTimeout, setMcqCloseTimeout] = useState<NodeJS.Timeout | null>(
    null,
  );
  const [isArticleDropdownOpen, setIsArticleDropdownOpen] = useState(false);
  const [articleCloseTimeout, setArticleCloseTimeout] =
    useState<NodeJS.Timeout | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [userCloseTimeout, setUserCloseTimeout] =
    useState<NodeJS.Timeout | null>(null);

  const isUserDropDownOpenMemo = useMemo(() => {
    return isUserDropdownOpen;
  }, [isUserDropdownOpen]);

  const isMcqDropDownOpenMemo = useMemo(() => {
    return isMcqDropdownOpen;
  }, [isMcqDropdownOpen]);

  const isArticleDropDownOpenMemo = useMemo(() => {
    return isArticleDropdownOpen;
  }, [isArticleDropdownOpen]);

  useEffect(() => {
    setIsOpen(false);
    setIsUserMenuOpen(false);
  }, [pathName]);

  const close = (type: DropDownTypes) => {
    // console.log("close", type);
    if (type === "mcq") {
      setIsMcqDropdownOpen(false);
    } else if (type === "article") {
      setIsArticleDropdownOpen(false);
    } else if (type === "user") {
      setIsUserDropdownOpen(false);
    }
  };

  const open = (type: DropDownTypes) => {
    // console.log("open", type);
    if (type === "mcq") {
      if (mcqCloseTimeout) {
        // clearTimeout(mcqCloseTimeout);
        // setMcqCloseTimeout(null);
      }
      setIsMcqDropdownOpen(true);
    } else if (type === "article") {
      if (articleCloseTimeout) {
        clearTimeout(articleCloseTimeout);
        setArticleCloseTimeout(null);
      }
      setIsArticleDropdownOpen(true);
    } else if (type === "user") {
      if (userCloseTimeout) {
        clearTimeout(userCloseTimeout);
        setUserCloseTimeout(null);
      }
      setIsUserDropdownOpen(true);
    }
  };

  const toggle = (type: DropDownTypes) => () => {
    // console.log("toggle", type);
    if (type === "mcq") {
      setIsMcqDropdownOpen((prev) => !prev);
    } else if (type === "article") {
      setIsArticleDropdownOpen((prev) => !prev);
    } else if (type === "user") {
      //   console.log("user", isUserDropdownOpen);
      setIsUserDropdownOpen((prev) => !prev);
    }
  };

  const handleOpenDropDown =
    (type: DropDownTypes, shouldToggle = false) =>
    () => {
      //   console.log("handleOpenDropDown", type);
      for (const key of dropDownTypes) {
        if (key !== type) {
          close(key as DropDownTypes);
        }
      }
      if (shouldToggle) {
        toggle(type);
      } else {
        open(type);
      }
    };

  const timedClose = (type: DropDownTypes) => () => {
    const time = 400;
    if (type === "mcq") {
      setMcqCloseTimeout(
        setTimeout(() => {
          close(type);
        }, time),
      );
    } else if (type === "article") {
      setArticleCloseTimeout(
        setTimeout(() => {
          close(type);
        }, time),
      );
    } else if (type === "user") {
      setUserCloseTimeout(
        setTimeout(() => {
          close(type);
        }, time),
      );
    }
  };

  const handleUserMenuToggle = () => {
    if (isUserMenuOpen) {
      setIsUserMenuOpen(false);
      setChosenMenu("main");
    } else {
      if (userContext.user) {
        setChosenMenu("user");
        setIsUserMenuOpen(true);
      }
      setIsOpen(false);
    }
  };

  const handleMainMenuToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setChosenMenu("main");
    } else {
      setChosenMenu("main");
      setIsOpen(true);
      setIsUserMenuOpen(false);
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-[999] mx-auto flex h-fit max-w-screen-2xl flex-col items-center justify-between border-2 border-[#E9E5F6] bg-white md:flex-row">
      <div className="border-purple-200 flex h-[64px] w-full min-w-80 items-center justify-between gap-4 border-b-2 border-solid px-4 md:h-[81px] md:border-none">
        <Link href="/" className="w-fit md:w-1/4 lg:w-1/3">
          <Image
            src="/logo/logo-small.svg"
            alt="logo"
            width={15.9}
            height={16.82}
            priority
            className="md:hidden"
          />
          <Image
            src="/logo/logo.svg"
            alt="logo"
            width={145}
            height={33}
            priority
            className="hidden md:block"
          />
        </Link>
        <div className="hidden h-full w-full items-center justify-between gap-4 md:flex md:w-3/4 lg:w-2/3">
          <ul className="flex h-full flex-col items-center justify-center gap-4 md:flex-row">
            <NavLink href="/" label="Home" />
            <NavLink
              href="#"
              label="MCQ's"
              onTouchStart={handleOpenDropDown("mcq")}
              onMouseEnter={handleOpenDropDown("mcq")}
              onMouseLeave={timedClose("mcq")}
              onClick={(e) => {
                e.preventDefault();
                handleOpenDropDown("mcq")();
              }}
              dropDown={
                <div
                  style={{ left: "0%" }}
                  onMouseLeave={timedClose("mcq")}
                  onMouseEnter={() => {
                    // Clear any timeout that might close the dropdown prematurely
                    if (mcqCloseTimeout) {
                      clearTimeout(mcqCloseTimeout);
                      setMcqCloseTimeout(null);
                    }
                  }}
                  className={cn(
                    "dropdown",
                    jakartaFont.className,
                    isMcqDropDownOpenMemo ? "open" : "",
                  )}
                >
                  <div className="w-68 flex flex-col justify-between gap-2">
                    <Link
                      href="/quiz"
                      className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                    >
                      <ShieldQuestion className="h-8 w-8 stroke-purple-500" />
                      <div className="w-52">
                        <Paragraph
                          textSize="text-sm"
                          textColor="text-purple-500"
                        >
                          Quiz
                        </Paragraph>
                        <Paragraph
                          textSize="text-xs"
                          textColor="text-purple-500"
                          extraClasses={["text-wrap", "text-opacity-80"]}
                        >
                          Challenge your knowledge
                        </Paragraph>
                      </div>
                    </Link>
                    <Link
                      prefetch={true}
                      href="/flash-card"
                      className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                    >
                      <CreditCard className="h-8 w-8 stroke-purple-500" />
                      <div className="w-52">
                        <Paragraph
                          textSize="text-sm"
                          textColor="text-purple-500"
                        >
                          Flash Card
                        </Paragraph>
                        <Paragraph
                          textSize="text-xs"
                          textColor="text-purple-500"
                          extraClasses={["text-wrap", "text-opacity-80"]}
                        >
                          View the cards with images
                        </Paragraph>
                      </div>
                    </Link>
                    <Link
                      href="/mock-test"
                      className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                    >
                      <Newspaper className="h-8 w-8 stroke-purple-500" />
                      <div className="w-52">
                        <Paragraph
                          textSize="text-sm"
                          textColor="text-purple-500"
                        >
                          Mock Test
                        </Paragraph>
                        <Paragraph
                          textSize="text-xs"
                          textColor="text-purple-500"
                          extraClasses={["text-wrap", "text-opacity-80"]}
                        >
                          Sharpen your skills and boost confidence
                        </Paragraph>
                      </div>
                    </Link>
                  </div>
                </div>
              }
            />
            {/* <Dropdown /> */}
            <NavLink
              href="#"
              label="Articles"
              onTouchStart={handleOpenDropDown("article")}
              onMouseEnter={handleOpenDropDown("article")}
              onMouseLeave={timedClose("article")}
              onClick={(e) => {
                e.preventDefault();
                handleOpenDropDown("article")();
              }}
              dropDown={
                <div
                  style={{ left: "0%" }}
                  onMouseLeave={timedClose("article")}
                  onMouseEnter={() => {
                    // Clear any timeout that might close the dropdown prematurely
                    if (mcqCloseTimeout) {
                      clearTimeout(mcqCloseTimeout);
                      setMcqCloseTimeout(null);
                    }
                  }}
                  className={cn(
                    "dropdown",
                    jakartaFont.className,
                    isArticleDropDownOpenMemo ? "open" : "",
                  )}
                >
                  <Link
                    href="/blog"
                    className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                  >
                    <BookOpenCheck className="stroke-purple-500" />
                    <Paragraph textSize="text-sm" textColor="text-purple-500">
                      Our Blogs
                    </Paragraph>
                  </Link>
                  <Link
                    href="/rehab"
                    className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                  >
                    <Crown className="stroke-purple-500" />
                    <Paragraph textSize="text-sm" textColor="text-purple-500">
                      Rehab Protocols
                    </Paragraph>
                  </Link>
                </div>
              }
            />
            <NavLink href="/about-us" label="About Us" />
            <NavLink href="/contact" label="Contact" />
          </ul>
          <div className="relative flex cursor-pointer flex-col items-center gap-4 md:flex-row">
            {userContext.user ? (
              <>
                <ChevronDownIcon
                  onTouchStart={handleOpenDropDown("user")}
                  onMouseEnter={handleOpenDropDown("user")}
                  // onMouseLeave={() => {
                  //   timedClose("user")();
                  //   console.log("icon out");
                  // }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenDropDown("user")();
                  }}
                />

                <div
                  className="relative h-[38px] w-[38px] overflow-hidden rounded-full"
                  onTouchStart={handleOpenDropDown("user")}
                  onMouseEnter={handleOpenDropDown("user")}
                  // onMouseLeave={timedClose("user")}
                  onClick={handleOpenDropDown("user")}
                >
                  {userContext.user.image ? (
                    <Image
                      src={userContext.user.image}
                      alt="user-image"
                      layout="fill"
                      priority
                      className="absolute inset-0 bg-center object-cover"
                    />
                  ) : (
                    <p>{(userContext.user.name ?? "U").substring(0, 1)}</p>
                  )}
                </div>
                <div
                  style={{ right: "0", top: "120%" }}
                  onMouseLeave={timedClose("user")}
                  onMouseEnter={() => {
                    // Clear any timeout that might close the dropdown prematurely
                    if (mcqCloseTimeout) {
                      clearTimeout(mcqCloseTimeout);
                      setMcqCloseTimeout(null);
                    }
                  }}
                  className={cn(
                    "dropdown",
                    jakartaFont.className,
                    isUserDropDownOpenMemo ? "open" : "",
                  )}
                >
                  <Link
                    href="/profile"
                    className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                  >
                    <Paragraph textSize="text-sm" textColor="text-purple-500">
                      My Profile
                    </Paragraph>
                  </Link>
                  <Link
                    href="/dashboard/my-dashboard"
                    className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                  >
                    <Paragraph textSize="text-sm" textColor="text-purple-500">
                      My Dashboard
                    </Paragraph>
                  </Link>
                  <Link
                    href="/logout"
                    className="flex items-start gap-2 rounded-lg bg-black-300 bg-opacity-0 px-4 py-2 text-xs font-normal transition-all duration-300 hover:bg-opacity-10 hover:font-bold"
                  >
                    <Paragraph textSize="text-sm" textColor="text-purple-500">
                      Sign Out
                    </Paragraph>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <Button type="link" variant="white" href="/sign-up">
                  Join
                </Button>
                <Button type="link" variant="white-ghost" href="/sign-in">
                  Sign In
                </Button>
              </>
            )}
          </div>
        </div>
        <div className=" flex items-center justify-end gap-2 md:hidden">
          {userContext.user ? (
            <AvatarButton
              isOpen={isUserMenuOpen}
              toggle={handleUserMenuToggle}
              image={userContext?.user?.image ?? undefined}
              name={userContext?.user?.name ?? "U"}
            />
          ) : null}
          <MobileButton isOpen={isOpen} toggle={handleMainMenuToggle} />
        </div>
      </div>
      <div
        className={cn(
          "h-available absolute flex w-full flex-col justify-between gap-6 bg-white px-6 py-12 transition-all duration-300 ease-out md:hidden",
          isOpen || isUserMenuOpen
            ? "z-[900] opacity-100"
            : "-translate-x-full",
        )}
      >
        {chosenMenu !== "user" ? (
          <ul
            className={cn(
              "flex flex-row flex-wrap justify-start gap-6 text-left transition-all",
              chosenMenu === "main"
                ? "scale-100 opacity-100"
                : "scale-0 opacity-0",
            )}
          >
            {Object.keys(links).map((key) => {
              const item = links[key];
              if (item.type === "dropdown") {
                return (
                  <React.Fragment key={key}>
                    <NavLink
                      href="#"
                      label={item.label}
                      isMobile
                      key={`${key}-label`}
                    />
                    {Object.keys(item.children).map((childKey) => {
                      const childItem = item.children[childKey];
                      if (childItem.type === "link") {
                        return (
                          <NavLink
                            key={childKey}
                            href={childItem.href}
                            label={childItem.label}
                            isMobile
                            isChild
                          />
                        );
                      }
                      return null;
                    })}
                  </React.Fragment>
                );
              }
              return (
                <NavLink
                  key={key}
                  href={item.href}
                  label={item.label}
                  isMobile
                />
              );
            })}
          </ul>
        ) : (
          <ul
            className={cn(
              "flex flex-row-reverse flex-wrap justify-start gap-6 text-right transition-opacity",
              chosenMenu === "user" ? "opacity-100" : "opacity-0",
            )}
          >
            <NavLink href="/profile" label="My Profile" isMobile />
            <NavLink
              href="/dashboard/my-dashboard"
              label="My Dashboard"
              isMobile
            />
            <NavLink href="/sign-out" label="Sign Out" isMobile />
          </ul>
        )}
      </div>
    </header>
  );
}
