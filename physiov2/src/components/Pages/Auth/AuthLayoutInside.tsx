"use client";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Button } from "@/components/Native/Button/Button";
import { HeadingTwo } from "@/components/Native/Heading/HeadingTwo";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { forgotPassword, login, register } from "@/db/User/actions";
import Image from "next/image";
import Link from "next/link";
import { ActionForm } from "./ActionForm";
import { signInCredentialsAction, signInGuestAction } from "@/actions/Auth";
import { SignInFacebookButton } from "@/components/Auth/Buttons/FacebookLoginButton";
import { SignInGoogleButton } from "@/components/Auth/Buttons/GoogleLoginButton";

interface AuthLayoutInsideProps {
  version: "sign-up" | "sign-in" | "forgot-password";
  children?: React.ReactNode;
  justForm?: boolean;
  formAction?: string;
  className?: string;
  heading?: string;
  next?: string;
}

interface AuthVersionData {
  heading: string;
  buttonText: string;
  guestButtonText?: string;
  backgroundImage: string;
}

const versionData: Record<AuthLayoutInsideProps["version"], AuthVersionData> = {
  "forgot-password": {
    heading: "Forgot Password",
    buttonText: "Reset Password",
    backgroundImage: "bg-forgot-password-background",
  },
  "sign-in": {
    heading: "Login",
    buttonText: "Sign In",
    guestButtonText: "Continue as Guest",
    backgroundImage: "bg-login-background",
  },
  "sign-up": {
    heading: "Sign Up",
    buttonText: "Sign Up",
    guestButtonText: "Continue as Guest",
    backgroundImage: "bg-register-background",
  },
};

const actionMap = {
  "sign-in": signInCredentialsAction,
  "sign-up": signInCredentialsAction,
  "forgot-password": signInCredentialsAction,
};

const initDataMap = {
  "sign-in": {
    email: "",
    password: "",
    general: "",
  },
  "sign-up": {
    email: "",
    name: "",
    password: "",
    general: "",
  },
  "forgot-password": {
    email: "",
    general: "",
  },
};

export const AuthLayoutInside = async ({
  version = "sign-in",
  justForm = false,
  children,
  formAction,
  className,
  heading,
  next,
}: AuthLayoutInsideProps) => {
  const actionToUse = actionMap[version];
  const initDataToUse = initDataMap[version];
  const outsideClass =
    (justForm
      ? "flex flex-column justify-center items-center w-full"
      : "flex-0.5 flex-column flex h-full justify-center p-12 lg:justify-end") +
    ` ${className}`;

  const insideClass =
    (justForm
      ? " overflow-y-auto"
      : "mr-4 flex min-h-full w-full flex-col items-start justify-center gap-8 text-left lg:max-w-[508px]d") +
    ` ${className}`;

  const baseClasses = justForm
    ? [
        "flex",
        "flex-column",
        "justify-center",
        "items-center",
        "h-full",
        "w-full",
        "p-4",
      ]
    : [
        "grid",
        "grid-cols-1",
        "lg:grid-cols-2",
        "grid-rows-1",
        "h-full",
        "w-full",
        "p-0",
      ];

  if (className) baseClasses.push(className);
  return (
    <FullWidthSection extraClasses={baseClasses}>
      <div className={outsideClass}>
        <div className={insideClass}>
          <HeadingTwo extraClasses={["w-full"]}>
            {heading ?? versionData[version].heading}
          </HeadingTwo>
          <ActionForm
            formAction={actionToUse}
            initData={initDataToUse}
            version={version}
            next={next}
          >
            {children}
            <Button type="submit" variant="purple" wide={true}>
              {versionData[version].buttonText}
            </Button>
            {versionData[version].guestButtonText ? (
              <Button
                type="button"
                onClick={() => signInGuestAction(new FormData())}
                variant="purple-ghost"
                wide={true}
              >
                {versionData[version].guestButtonText}
              </Button>
            ) : null}
          </ActionForm>
          <div className="flex w-full flex-row items-center justify-center gap-2">
            <span className="h-0.5 w-full bg-black-200" />
            <Paragraph textSize="text-xs" textColor="text-black-400">
              OR
            </Paragraph>
            <span className="h-0.5 w-full bg-black-200" />
          </div>
          <SignInFacebookButton />
          <SignInGoogleButton />
          <span className="scale-90">
            {version === "sign-in" ? (
              <Paragraph textSize="text-xs" textColor="text-black-400">
                New to Physiohub? <Link href="/sign-up">Sign up here</Link>
              </Paragraph>
            ) : null}
            {version === "sign-up" ? (
              <Paragraph textSize="text-xs" textColor="text-black-400">
                Already A Member? <Link href="/sign-in">Login Here</Link>
              </Paragraph>
            ) : null}
          </span>
        </div>
      </div>
      {justForm ? null : (
        <div
          className={`flex-column hidden h-full w-full bg-[#E3E7FF] lg:flex ${versionData[version].backgroundImage}`}
        >
          {/* <Image  src="/backgrounds/login.png" width={854} height={1017} alt="Demo of Physiohub" className="h-auto w-full object-cover" /> */}
        </div>
      )}
    </FullWidthSection>
  );
};
