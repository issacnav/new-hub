"use client";

import { type ElementRef, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<ElementRef<"dialog">>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [mounted]);

  function onDismiss() {
    router.back();
  }

  return mounted
    ? createPortal(
        <div className="relative z-10">
          <div className="fixed inset-0 bg-black-500 bg-opacity-20 transition-opacity" />
          <dialog
            ref={dialogRef}
            className="modal fixed inset-0 z-10 w-screen bg-transparent"
            onClose={() => onDismiss()}
          >
            <div className="flex min-h-full items-end justify-center bg-transparent p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                {children}
                <button
                  type="button"
                  onClick={() => onDismiss()}
                  className="absolute right-[18px] top-[18px] h-[36px] w-[36px] rounded-full bg-purple-500 text-white"
                >
                  X
                </button>
              </div>
            </div>
          </dialog>
        </div>,
        document?.getElementById("modal-root")!,
      )
    : null;
}
