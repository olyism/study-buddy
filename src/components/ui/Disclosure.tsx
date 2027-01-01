"use client";
import * as Collapsible from "@radix-ui/react-collapsible";
import { ChevronDown } from "./icons";
import type { ReactNode } from "react";

export function Disclosure({
  title,
  children,
  defaultOpen,
  className,
}: {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <Collapsible.Root className={className} defaultOpen={defaultOpen}>
      <Collapsible.Trigger
        data-ui=""
        className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left font-extrabold"
      >
        {title}
        <ChevronDown
          aria-hidden
          width={22}
          height={22}
          className="shrink-0 group-data-[state=open]:rotate-180"
        />
      </Collapsible.Trigger>
      <Collapsible.Content>{children}</Collapsible.Content>
    </Collapsible.Root>
  );
}
