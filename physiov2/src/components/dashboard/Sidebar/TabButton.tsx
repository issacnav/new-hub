import Link from "next/link";

interface TabButtonProps {
  children: React.ReactNode;
  active: Boolean;
  href: string;
}

export default function TabButton({
  children,
  active = false,
  href = "",
}: TabButtonProps) {
  return (
    <Link
      href={href}
      className={`radius-lg flex cursor-pointer gap-[22px] rounded-xl bg-blue-100 bg-opacity-0 px-[30px] py-[18px] transition-all duration-150 hover:bg-opacity-100 ${active ? "bg-opacity-100" : ""}`}
    >
      {children}
    </Link>
  );
}
