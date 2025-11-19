import { AuthLayoutInside } from "./AuthLayoutInside";

export function SignUpPage({
  justForm,
  next,
}: {
  justForm?: boolean;
  next?: string;
}) {
  return <AuthLayoutInside version="sign-up" justForm={justForm} next={next} />;
}
