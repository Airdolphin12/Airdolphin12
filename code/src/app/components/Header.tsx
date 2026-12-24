import { Button } from "./ui/button"
import { Menu, X } from "lucide-react"
import { useRef, useState } from "react"
import sabaHeaderMark from "../../../assets/saba-header-mark.svg"
import { shopUrl } from "../studio-links"

const navigation = [
  { label: "Our Work", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contacts" },
  { label: "Docs", href: shopUrl },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="sticky top-0 z-50 border-b bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="relative mx-auto flex min-h-[56px] max-w-[1140px] flex-wrap items-center justify-between gap-x-2 px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6">
        <a
          href="#top"
          className="flex min-h-11 w-fit items-center gap-2 rounded-md font-['Inter:Bold',sans-serif] font-bold focus-visible:outline-2"
        >
          <span className="relative grid size-[30px] shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
            <span aria-hidden="true">S</span>
            <img
              src={sabaHeaderMark}
              alt=""
              className="absolute bg-primary"
              onError={(event) => {
                event.currentTarget.hidden = true
              }}
            />
          </span>
          Saba.Studio
        </a>
        <div className="flex items-center gap-1 md:order-3 md:justify-self-end">
          <Button asChild className="hidden sm:inline-flex md:h-[32px]">
            <a href={shopUrl}>Get a free consultation</a>
          </Button>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="size-11 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="studio-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <nav
          id="studio-navigation"
          aria-label="Main navigation"
          className={`${
            open ? "flex" : "hidden"
          } w-full flex-col pb-3 md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:pb-0`}
        >
          {navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2"
            >
              {label}
            </a>
          ))}
          <Button asChild className="mt-2 min-h-11 w-fit sm:hidden">
            <a href={shopUrl}>Get a free consultation</a>
          </Button>
        </nav>
      </div>
    </header>
  )
}
