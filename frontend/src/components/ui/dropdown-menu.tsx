import { Menu } from "@base-ui/react/menu"
import { cn } from "@/lib/utils"

function DropdownMenu({
  children,
  ...props
}: Menu.Root.Props & { className?: string }) {
  return <Menu.Root {...props}>{children}</Menu.Root>
}

function DropdownMenuTrigger({
  className,
  children,
  ...props
}: Menu.Trigger.Props & { className?: string }) {
  return (
    <Menu.Trigger
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {children}
    </Menu.Trigger>
  )
}

function DropdownMenuContent({
  className,
  children,
  ...props
}: Menu.Popup.Props & { className?: string }) {
  return (
    <Menu.Popup
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-lg border border-border bg-card p-1 text-body-base shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </Menu.Popup>
  )
}

function DropdownMenuItem({
  className,
  children,
  ...props
}: Menu.Item.Props & { className?: string }) {
  return (
    <Menu.Item
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded px-2 py-1.5 text-body-base outline-none transition-colors hover:bg-muted hover:text-on-surface focus:bg-muted focus:text-on-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </Menu.Item>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: Menu.Separator.Props & { className?: string }) {
  return (
    <Menu.Separator
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
}
