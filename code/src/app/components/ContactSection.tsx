import { Button } from "./ui/button"
import { studioEmail, studioPhone } from "../studio-links"

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate mt-3 flex min-h-[400px] scroll-mt-16 flex-col items-center rounded-t-[56px] border border-[#e8e8e873] bg-[#fcfcfc] px-5 pt-[73px] pb-16 text-center md:min-h-[486px] md:rounded-t-[105px]"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full rounded-t-[inherit] opacity-[0.055]"
      >
        <filter id="contact-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".87"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#contact-grain)" />
      </svg>
      <div
        aria-hidden="true"
        className="grid size-[115px] place-items-center rounded-full bg-[#f2f2f1]"
      >
        <img
          src={`${assetPathPrefix}/dbd731573e773741.svg`}
          alt=""
          onError={(event) => {
            event.currentTarget.hidden = true
          }}
        />
      </div>
      <h2
        id="contact-title"
        className="bg-linear-to-r from-[#151515] to-[#4d4d4d] bg-clip-text font-['DM_Sans:Bold',sans-serif] text-[39px] leading-tight font-bold tracking-[-1.35px] text-transparent [font-variation-settings:'opsz'_14] md:text-[50px] md:leading-[56px]"
      >
        Got a project?
        <br />
        Let’s Chat
      </h2>
      <div className="mt-9 flex flex-wrap justify-center gap-[10px]">
        <Button
          asChild
          className="h-[52px] min-w-[112px] rounded-full border-[3px] border-[#efeeed] bg-[#242424] text-[12px] font-normal hover:bg-[#393939]"
        >
          <a href={`mailto:${studioEmail}`}>
            <img
              src={`${assetPathPrefix}/231c9024614617a0.svg`}
              alt=""
              onError={(event) => {
                event.currentTarget.hidden = true
              }}
            />
            Email Us
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-[52px] min-w-[114px] rounded-full border-[3px] border-[#efeeed] text-[12px]"
        >
          <a
            href={`https://wa.me/${studioPhone.slice(1)}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </Button>
      </div>
    </section>
  )
}
