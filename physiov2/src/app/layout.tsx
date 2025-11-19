import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PhysioHub",
  icons: {
    icon: "/favicon.png",
  },
  description:
    "Unlock your full potential as a physiotherapist with us. Tailored resources, expert guidance, and specialized courses await, supporting your journey to be the best. Join now and elevate your physiotherapy career.",
};

export default function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
  }>,
) {
  return (
    <html lang="en" className="h-full w-full scroll-smooth bg-white">
      <body className="box-border h-full w-full min-w-80">
        {props.children}
        {props.modal}
        <div id="modal-root" />
      </body>
    </html>
  );
}
