import { useState } from "react"
import sabaHeaderMark from "../../../assets/saba-header-mark.svg"
import { shopUrl, studioEmail, studioPhone } from "../studio-links"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Separator } from "./ui/separator"

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#plans" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#features-title" },
      { label: "Support", href: "#contact" },
    ],
  },
  {
    title: "Contacts",
    links: [
      { label: studioPhone, href: `tel:${studioPhone}` },
      { label: studioEmail, href: `mailto:${studioEmail}` },
    ],
  },
]

export function Footer() {
  const [subscribeNotice, setSubscribeNotice] = useState(false)
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-[1140px] px-4 py-12 md:px-6 lg:py-[56px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-7">
          <div className="col-span-2 md:col-span-1">
            <a
              href="#top"
              className="mb-[14px] flex w-fit items-center gap-[7px] rounded-md font-['Inter:Bold',sans-serif] font-bold focus-visible:outline-2"
            >
              <span className="relative grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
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
            <p className="mb-[21px] max-w-[380px] text-[14px] leading-[21px] text-muted-foreground">
              We design brands that people love, and give old-brands a refresh.
            </p>
            <form
              className="flex max-w-[374px] gap-[7px]"
              onSubmit={(event) => {
                event.preventDefault()
                window.open(shopUrl, "_blank", "noopener,noreferrer")
                setSubscribeNotice(true)
              }}
            >
              <Input
                type="email"
                autoComplete="email"
                aria-label="Email address"
                required
                placeholder="Enter your email"
                className="h-11 border-black/19 text-[12px] md:h-[32px] md:text-[12px]"
              />
              <Button type="submit" className="h-11 md:h-[32px]">
                Subscribe
              </Button>
            </form>
            {subscribeNotice && (
              <p role="status" className="mt-2 text-muted-foreground">
                Opened the linked site. This page doesn’t submit or store your
                email.
              </p>
            )}
          </div>
          {footerGroups.map(({ title, links }) => (
            <div
              key={title}
              id={title === "Contacts" ? "contacts" : undefined}
              className={`scroll-mt-20 ${
                title === "Contacts" ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <h3 className="mb-[14px] font-['Inter:Medium',sans-serif] text-[14px] leading-[21px] font-medium">
                {title}
              </h3>
              <ul className="text-[12.25px] leading-[17.5px] text-muted-foreground md:space-y-[7px]">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="inline-flex min-h-11 max-w-full items-center rounded-sm break-all hover:text-foreground focus-visible:outline-2 md:min-h-0"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-7" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 text-sm text-muted-foreground md:mb-0">
            © {new Date().getFullYear()} Saba.Studio. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
