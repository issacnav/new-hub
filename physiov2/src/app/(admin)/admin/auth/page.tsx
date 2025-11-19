import { LogoIcon } from "@/components/Icons/LogoIcon";
import { SignInPage } from "@/components/Pages/Auth/SignInPage";

export default async function AdminAuthPage({
  searchParams: { next },
}: {
  searchParams: { next: string };
}) {
  return (
    <div className="mx-auto flex h-full w-[794px] flex-col items-center justify-center gap-8">
      <div className="flex w-full items-center justify-center pt-4">
        <LogoIcon />
      </div>

      <div className="w-full rounded-2xl border-2 border-blue-100 bg-white p-8">
        <SignInPage
          justForm={true}
          next={next}
          className="!mx-0 w-full"
          heading="Admin Login Access"
        />
      </div>
    </div>
  );
}
