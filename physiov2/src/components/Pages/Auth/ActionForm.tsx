"use client";

import { useMemo } from "react";
import { useFormState } from "react-dom";

interface ActionFormProps {
  children: React.ReactNode;
  formAction: (formData: FormData) => any;
  initData: any;
  version: "sign-in" | "sign-up" | "forgot-password";
  next?: string;
}

export const ActionForm = ({
  children,
  formAction,
  initData,
  version,
  next,
}: ActionFormProps) => {
  const [state, action] = useFormState(formAction, initData);

  const message = useMemo(() => {
    let error: string = "";
    for (const key in state) {
      if (state[key].length > 0) {
        error = state[key];
        break;
      }
    }
    return error;
  }, [state]);

  return (
    <form action={formAction} className="flex w-full flex-col gap-8">
      {version === "sign-in" ? (
        <>
          {next && next.length > 0 && (
            <input type="hidden" name="callbackUrl" value={next} />
          )}
          <div className="flex flex-col gap-4">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email address"
              className="rounded-lg border-2 border-black-200 p-2 text-xs outline-none transition-colors duration-300 focus:border-black-400"
            />
          </div>
          <div className="flex flex-col gap-4">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Must have at least 8 characters"
              className="rounded-lg border-2 border-black-200 p-2 text-xs outline-none transition-colors duration-300 focus:border-black-400"
            />
          </div>
        </>
      ) : (
        <>
          {next && next.length > 0 && (
            <input type="hidden" name="next" value={next} />
          )}
          <div className="flex flex-col gap-4">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email address"
              className="rounded-lg border-2 border-black-200 p-2 text-xs outline-none transition-colors duration-300 focus:border-black-400"
            />
          </div>
          <div className="flex flex-col gap-4">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Full Name"
              className="rounded-lg border-2 border-black-200 p-2 text-xs outline-none transition-colors duration-300 focus:border-black-400"
            />
          </div>
          <div className="flex flex-col gap-4">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Must have at least 8 characters"
              className="rounded-lg border-2 border-black-200 p-2 text-xs outline-none transition-colors duration-300 focus:border-black-400"
            />
          </div>
        </>
      )}
      {children}
      {message.length > 0 ? <p className="text-red-500">{message}</p> : null}
    </form>
  );
};
