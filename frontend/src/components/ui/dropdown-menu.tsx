import { useState, useRef, useEffect, createContext, useContext, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

type DropdownCtx = { open: boolean; setOpen: (v: boolean) => void };

const DropdownCtx = createContext<DropdownCtx>({
  open: false,
  setOpen: () => {},
});

function useDropdown() {
  return useContext(DropdownCtx);
}

/* ------------------------------------------------------------------ */
/*  Root                                                               */
/* ------------------------------------------------------------------ */

function DropdownMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <DropdownCtx.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </DropdownCtx.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  Trigger                                                            */
/* ------------------------------------------------------------------ */

function DropdownMenuTrigger({
  className,
  children,
  ...props
}: {
  className?: string;
  children: ReactNode;
}) {
  const { setOpen, open } = useDropdown();
  return (
    <button
      type="button"
      className={cn("cursor-pointer", className)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(!open);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Content  (absolutely-positioned popup)                             */
/* ------------------------------------------------------------------ */

function DropdownMenuContent({
  className,
  children,
  align = "end",
}: {
  className?: string;
  children: ReactNode;
  align?: "start" | "end";
}) {
  const { open, setOpen } = useDropdown();
  const ref = useRef<HTMLDivElement>(null);

  /* click outside → close */
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: globalThis.MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const id = setTimeout(() => document.addEventListener("click", handleClick), 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener("click", handleClick);
    };
  }, [open, setOpen]);

  /* close on Escape */
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 min-w-[10rem] overflow-hidden rounded-lg border border-border bg-card p-1 text-body-base shadow-md",
        align === "end" ? "right-0" : "left-0",
        "top-full mt-1",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Item                                                               */
/* ------------------------------------------------------------------ */

function DropdownMenuItem({
  className,
  children,
  onClick,
  ...props
}: {
  className?: string;
  children: ReactNode;
  onClick?: (e: MouseEvent) => void;
}) {
  const { setOpen } = useDropdown();
  return (
    <button
      type="button"
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center gap-2 rounded px-2 py-1.5 text-body-base outline-none transition-colors hover:bg-muted hover:text-on-surface focus:bg-muted focus:text-on-surface",
        className
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
        setOpen(false);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Separator                                                          */
/* ------------------------------------------------------------------ */

function DropdownMenuSeparator({ className, ...props }: { className?: string }) {
  return <div className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
};
