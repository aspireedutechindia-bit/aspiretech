"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const loadDrawer = () => import("@/components/layout/mobile-drawer");
const MobileDrawer = dynamic(loadDrawer, { ssr: false });

/**
 * Menu button for screens below 1024px. The drawer itself is fetched on first use
 * (warmed up on pointer-down / focus), keeping it out of the initial page JS.
 */
export function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Button
        ref={buttonRef}
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? "mobile-menu" : undefined}
        onPointerDown={() => void loadDrawer()}
        onFocus={() => void loadDrawer()}
        onClick={() => {
          setRequested(true);
          setOpen(true);
        }}
      >
        <Menu className="size-6" />
      </Button>
      {requested && (
        <MobileDrawer
          pathname={pathname}
          open={open}
          onOpenChange={setOpen}
          returnFocusTo={buttonRef}
        />
      )}
    </>
  );
}
