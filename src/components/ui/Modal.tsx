"use client";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "./icons";
import type { ReactElement, ReactNode } from "react";

// Radix portals the dialog outside the app shell. Also prevent background
// controls from receiving programmatic focus while the dialog is open.
function isolateBackground(node: HTMLDivElement | null) {
  if (!node) return;
  const background = Array.from(
    document.querySelectorAll<HTMLElement>(".shell, #working-panel, .modal"),
  ).filter((el) => el !== node && !el.inert);
  for (const el of background) el.inert = true;
  return () => {
    for (const el of background) el.inert = false;
  };
}
const overlay = "fixed inset-0 z-40 bg-[#24213e66]";
const content =
  "modal fixed top-1/2 left-1/2 z-50 max-h-[92dvh] -translate-1/2 overflow-y-auto overscroll-contain";
export function Modal({
  trigger,
  title,
  children,
  className = "",
  closeLabel = "Close",
}: {
  trigger: ReactElement;
  title: string;
  children: ReactNode;
  className?: string;
  closeLabel?: string;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={overlay} />
        <Dialog.Content
          ref={isolateBackground}
          aria-describedby={undefined}
          className={`${content} ${className}`}
        >
          <div className="flex items-center justify-between gap-2">
            <Dialog.Title className="text-xl font-black">{title}</Dialog.Title>
            <Dialog.Close aria-label={closeLabel}>
              <X aria-hidden width={24} height={24} />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ConfirmAction({
  trigger,
  title,
  description,
  action,
  cancel = "Cancel",
  lang = "en-AU",
  onConfirm,
}: {
  trigger: ReactElement;
  title: string;
  description: string;
  action: string;
  cancel?: string;
  lang?: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={overlay} />
        <AlertDialog.Content
          ref={isolateBackground}
          lang={lang}
          className={content}
        >
          <AlertDialog.Title className="text-xl font-black">
            {title}
          </AlertDialog.Title>
          <AlertDialog.Description className="my-4">
            {description}
          </AlertDialog.Description>
          <div className="flex flex-wrap gap-2">
            <AlertDialog.Cancel>{cancel}</AlertDialog.Cancel>
            <AlertDialog.Action
              className="bg-red-100 text-red-900 hover:bg-red-200"
              onClick={onConfirm}
            >
              {action}
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
