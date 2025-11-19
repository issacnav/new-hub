"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { QuizSetting } from "@/components/Models/Quiz/QuizSetting";
import { validateSession } from "@/db/User/actions";

interface QuizModalProps {
  isOpen: Boolean;
  slug: string;
  questionsLength: number;
  Close: () => void;
}

export function QuizModal({
  isOpen,
  slug,
  questionsLength,
  Close,
}: QuizModalProps) {
  const [user, setUser] = useState("");

  useEffect(() => {
    validateSession().then((res) => {
      if (res) {
        setUser(res.id);
      }
    });
  }, []);

  if (!isOpen) return null;

  return (
    <div className="bg-gray fixed inset-0 z-50 flex items-center justify-center bg-black-500 bg-opacity-20 transition-opacity">
      <div className="bg-gray-900 fixed inset-0 bg-opacity-50">
        <div className="flex min-h-full items-end justify-center bg-transparent p-8 text-center sm:items-center sm:p-0">
          <div className="relative max-h-[85vh] w-[300px] transform rounded-2xl bg-white text-left shadow-xl transition-all sm:my-8 md:w-[480px] lg:w-[896px]">
            <QuizSetting
              slug={slug}
              questionsLength={questionsLength}
              userId={user}
              removeModal={Close}
            />
            <button
              type="button"
              onClick={() => Close()}
              className="absolute right-[20px] top-[20px]"
            >
              <X width={36} height={36} strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
