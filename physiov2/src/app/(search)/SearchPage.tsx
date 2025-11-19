import { HeadingOne } from "@/components/Native/Heading/HeadingOne";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { SearchBar } from "./SearchBar";
import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Pagination } from "@/components/Common/Pagination/Pagination";
import Link from "next/link";
import { Button } from "@/components/Native/Button/Button";
import { SearchBarTitle } from "./SearchBarTitle";
import { Footer } from "@/components/Layout/Footer/Footer";

interface SearchPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
  newHref?: string;
  pageNumber?: number;
  perPageNumber?: number;
  totalResults?: number;
}

export const SearchPage = ({
  title,
  description,
  children,
  newHref = "",
  pageNumber = 0,
  perPageNumber = 0,
  totalResults = 0,
}: SearchPageProps) => {
  return (
    <FullWidthSection extraClasses={["bg-black-100", "h-available"]}>
      <ContainedWidthSection extraClasses={["group/search"]}>
        <SearchBarTitle title={title} href={newHref} />
        <Paragraph extraClasses={["mt-6"]}>{description}</Paragraph>
        <SearchBar extraClasses={["mt-5"]} />
        {children}
        <Pagination
          pageNumber={pageNumber}
          perPageNumber={perPageNumber}
          totalResults={totalResults}
        />
      </ContainedWidthSection>
      {/* <div className="mt-24 hidden lg:block">
        <Footer />
      </div> */}
    </FullWidthSection>
  );
};
