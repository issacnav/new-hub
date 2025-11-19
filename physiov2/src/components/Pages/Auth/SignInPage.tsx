import { AuthLayoutInside } from "./AuthLayoutInside";

export function SignInPage({
  justForm,
  next,
  className,
  heading,
}: {
  justForm?: boolean;
  next?: string;
  className?: string;
  heading?: string;
}) {
  return (
    <AuthLayoutInside
      version="sign-in"
      justForm={justForm}
      className={className}
      heading={heading}
      next={next}
    />
  );
}
