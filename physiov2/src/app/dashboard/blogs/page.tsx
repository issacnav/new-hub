import BlogCard from "@/components/dashboard/blogs/BlogCard";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface BlogListProps {
  id: number;
  img: string;
  readAgo: string;
  category: string;
  title: string;
  writer: {
    avatar: string;
    name: string;
  };
}

export default function Blogs() {
  const blogList = [
    {
      id: 0,
      img: "/images/blog-img (1).svg",
      readAgo: "6 min read",
      category: "Muscle",
      title:
        "Unlocking the Secrets of Movement: Advanced Techniques for Enhancing Physiotherapy Outcomes",
      writer: {
        avatar: "/avatars/avatar-john.svg",
        name: "Dr John Doe",
      },
    },
    {
      id: 1,
      img: "/images/blog-img (2).svg",
      readAgo: "6 min read",
      category: "Muscle",
      title:
        "Unlocking the Secrets of Movement: Advanced Techniques for Enhancing Physiotherapy Outcomes",
      writer: {
        avatar: "/avatars/avatar-john.svg",
        name: "Dr John Doe",
      },
    },
    {
      id: 2,
      img: "/images/blog-img (3).svg",
      readAgo: "6 min read",
      category: "Muscle",
      title:
        "Unlocking the Secrets of Movement: Advanced Techniques for Enhancing Physiotherapy Outcomes",
      writer: {
        avatar: "/avatars/avatar-john.svg",
        name: "Dr John Doe",
      },
    },
    {
      id: 3,
      img: "/images/blog-img (1).svg",
      readAgo: "6 min read",
      category: "Muscle",
      title:
        "Unlocking the Secrets of Movement: Advanced Techniques for Enhancing Physiotherapy Outcomes",
      writer: {
        avatar: "/avatars/avatar-john.svg",
        name: "Dr John Doe",
      },
    },
  ];

  return (
    <div className="flex flex-col p-12">
      <div className="flex justify-between bg-blue-200 px-8 py-5">
        <HeadingFive>My Flashcards</HeadingFive>
        <div className="flex gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
            <ChevronLeft className="text-purple-500" />
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
            <ChevronRight className="text-purple-500" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 bg-black-100">
        {blogList.map(
          (
            { id, img, readAgo, title, category, writer }: BlogListProps,
            index,
          ) => (
            <div className="flex flex-col bg-white p-8" key={index}>
              <BlogCard
                key={id}
                img={img}
                readAgo={readAgo}
                title={title}
                category={category}
                writer={writer}
              />
            </div>
          ),
        )}
      </div>
    </div>
  );
}
