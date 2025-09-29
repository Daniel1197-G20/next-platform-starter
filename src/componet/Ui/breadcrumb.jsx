import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { ChevronRight, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

// Create a context so we can pass separator to children
const BreadcrumbContext = React.createContext({ separator: <ChevronRight /> })

// 🧭 Root breadcrumb container
const Breadcrumb = React.forwardRef(({ separator = <ChevronRight />, ...props }, ref) => {
  return (
    <BreadcrumbContext.Provider value={{ separator }}>
      <nav ref={ref} aria-label="breadcrumb" {...props} />
    </BreadcrumbContext.Provider>
  )
})
Breadcrumb.displayName = "Breadcrumb"

// 📜 Breadcrumb list wrapper
const BreadcrumbList = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <ol
      ref={ref}
      className={cn(
        "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
        className
      )}
      {...props}
    />
  )
})
BreadcrumbList.displayName = "BreadcrumbList"

// 🔗 Individual breadcrumb item
const BreadcrumbItem = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <li
      ref={ref}
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  )
})
BreadcrumbItem.displayName = "BreadcrumbItem"

// 🔗 Navigable breadcrumb link
const BreadcrumbLink = React.forwardRef(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      ref={ref}
      className={cn("transition-colors hover:text-foreground", className)}
      {...props}
    />
  )
})
BreadcrumbLink.displayName = "BreadcrumbLink"

// 📍 Current breadcrumb page (non-clickable)
const BreadcrumbPage = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  )
})
BreadcrumbPage.displayName = "BreadcrumbPage"

// ➡️ Breadcrumb separator (now uses context or children)
const BreadcrumbSeparator = ({ children, className, ...props }) => {
  const { separator } = React.useContext(BreadcrumbContext)
  return (
    <li
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:w-3.5 [&>svg]:h-3.5", className)}
      {...props}
    >
      {children ?? separator}
    </li>
  )
}
BreadcrumbSeparator.displayName = "BreadcrumbSeparator"

// ⋯ Breadcrumb ellipsis (for truncated paths)
const BreadcrumbEllipsis = ({ className, ...props }) => {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cn("flex h-9 w-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More</span>
    </span>
  )
}
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis"

// ✅ Export all components
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
