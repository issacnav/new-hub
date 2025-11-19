import Image from "next/image";

export default function BlogCard({
  img,
  readAgo,
  category,
  title,
  writer: { avatar, name },
}) {
  return (
    <div className="flex gap-8">
      <div className="relative">
        <Image
          className="min-h-[221px] min-w-[350px]"
          width={0}
          height={0}
          src={img}
          alt={""}
          unoptimized
        />
        <div className="absolute left-5 top-5 flex items-center gap-1 rounded-md bg-black-100 p-2">
          <Image width={21} height={21} src={"/icons/stopwatch.svg"} alt={""} />
          <div className="text-[14px] font-semibold text-black-500">
            {readAgo}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex pb-4 ">
            <div className="rounded-md border border-purple-500 px-2 py-1 font-medium text-purple-500 ">
              {category}
            </div>
          </div>

          <div className="text-[28px] font-bold text-black-500">{title}</div>
        </div>

        <div className="flex items-center gap-3">
          <Image width={38} height={38} src={avatar} alt={""} />

          <div className="font-medium text-black-400">{name}</div>
        </div>
      </div>
    </div>
  );
}
