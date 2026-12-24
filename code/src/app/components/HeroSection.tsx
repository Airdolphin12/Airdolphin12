import { useEffect, useRef } from "react"
import heroGrid from "../../../assets/ba7ea24ace0eba5fcc63d491a4226e2430ea1786.png"
import sabaHubMark from "../../../assets/saba-hub-mark.svg"

export function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    const cards = scene.querySelectorAll(".floating-card")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame: number

    const animateCards = () => {
      if (reducedMotion.matches) return
      cards.forEach((card, index) => {
        const element = card as HTMLElement
        const time = Date.now() * 0.001
        const offset = index * 0.5

        const x = Math.sin(time + offset) * 12
        const y = Math.cos(time + offset * 1.2) * 9
        const rotateX = Math.sin(time + offset) * 10
        const rotateY = Math.cos(time + offset * 0.8) * 15

        element.style.transform = `
          translate3d(${x}px, ${y}px, 0) 
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg)
        `
      })

      frame = requestAnimationFrame(animateCards)
    }

    const updateMotion = () => {
      cancelAnimationFrame(frame)
      cards.forEach((card) =>
        (card as HTMLElement).style.removeProperty("transform"),
      )
      if (!reducedMotion.matches) frame = requestAnimationFrame(animateCards)
    }
    updateMotion()
    reducedMotion.addEventListener("change", updateMotion)
    return () => {
      cancelAnimationFrame(frame)
      reducedMotion.removeEventListener("change", updateMotion)
    }
  }, [])

  return (
    <section className="relative isolate bg-background pt-20 pb-14 sm:pb-20 lg:min-h-[1030px] lg:pt-[153px]">
      <img
        src={heroGrid}
        alt=""
        width={1280}
        height={1067}
        onError={(event) => {
          event.currentTarget.hidden = true
        }}
        className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-[0.32]"
      />
      <div className="mx-auto max-w-[1140px] px-4 text-center">
        <h1 className="mx-auto mb-[21px] max-w-[950px] text-[clamp(34px,5.6vw,63px)] leading-none font-normal tracking-[-0.035em]">
          Custom Website
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            {" that powers"}
          </span>
          <span className="block">your business growth</span>
        </h1>
        <p className="mx-auto text-[15.75px] leading-[25px] tracking-[-0.29px] text-muted-foreground">
          Every project should demonstrate clarity of thought, purposeful design
          and considered execution from the first concept to the final delivered
          experience.
        </p>

        {/* 3D Graphics Scene */}
        <div className="relative mx-auto mt-14 h-[310px] max-w-[896px] sm:h-[400px] lg:mt-[105px] lg:h-[500px]">
          <div ref={sceneRef} className="relative size-full perspective-1000">
            {/* Floating Design System Components */}

            {/* Button Component Card */}
            <div className="floating-card absolute top-[11%] left-[5%] h-[84px] w-[110px] rounded-2xl border bg-card p-3 shadow-lg sm:left-[8%] sm:w-[140px] sm:p-[15px]">
              <div className="text-xs text-muted-foreground mb-2">Button</div>
              <div className="space-y-2">
                <div className="h-3 bg-primary rounded w-16"></div>
                <div className="h-3 bg-muted rounded w-20"></div>
              </div>
            </div>

            {/* Color Tokens Card */}
            <div className="floating-card absolute top-[22%] right-[3%] h-[98px] w-[106px] rounded-2xl border bg-card p-3 shadow-lg sm:right-[6%] sm:w-[126px] sm:p-[15px]">
              <div className="text-xs text-muted-foreground mb-2">Colors</div>
              <div className="grid grid-cols-4 gap-1">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <div className="w-4 h-4 bg-secondary rounded"></div>
                <div className="w-4 h-4 bg-accent rounded"></div>
                <div className="w-4 h-4 bg-muted rounded"></div>
                <div className="w-4 h-4 bg-destructive rounded"></div>
                <div className="w-4 h-4 bg-chart-1 rounded"></div>
                <div className="w-4 h-4 bg-chart-2 rounded"></div>
                <div className="w-4 h-4 bg-chart-3 rounded"></div>
              </div>
            </div>

            {/* Typography Card */}
            <div className="floating-card absolute top-[64%] left-[5%] hidden h-[112px] w-[154px] rounded-2xl border bg-card p-[15px] shadow-lg sm:block">
              <div className="mb-2 text-xs text-muted-foreground">
                Typography
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-foreground/90 rounded w-32"></div>
                <div className="h-3 bg-foreground/70 rounded w-28"></div>
                <div className="h-2 bg-foreground/50 rounded w-24"></div>
              </div>
            </div>

            {/* Component Library Card */}
            <div className="floating-card absolute top-[58%] right-[4%] h-[126px] w-[112px] rounded-2xl border bg-card p-3 shadow-lg sm:right-[8%] sm:w-[140px] sm:p-[15px]">
              <div className="text-xs text-muted-foreground mb-2">
                Components
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded"></div>
                  <div className="h-2 bg-muted rounded flex-1"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-secondary rounded"></div>
                  <div className="h-2 bg-muted rounded flex-1"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded"></div>
                  <div className="h-2 bg-muted rounded flex-1"></div>
                </div>
              </div>
            </div>

            {/* Spacing Tokens */}
            <div className="floating-card absolute top-[10%] right-[12%] hidden h-[70px] w-[112px] rounded-2xl border bg-card p-3 shadow-lg sm:block">
              <div className="text-xs text-muted-foreground mb-2">Spacing</div>
              <div className="space-y-1">
                <div className="h-1 bg-primary rounded w-4"></div>
                <div className="h-1 bg-primary rounded w-8"></div>
                <div className="h-1 bg-primary rounded w-12"></div>
                <div className="h-1 bg-primary rounded w-16"></div>
              </div>
            </div>

            {/* Icon Library */}
            <div className="floating-card absolute top-[63%] left-[5%] h-[84px] w-[110px] rounded-2xl border bg-card p-3 shadow-lg sm:left-[12%] sm:w-[126px] sm:p-[15px]">
              <div className="text-xs text-muted-foreground mb-2">Icons</div>
              <div className="grid grid-cols-4 gap-2">
                <div className="w-4 h-4 bg-foreground/20 rounded"></div>
                <div className="w-4 h-4 bg-foreground/30 rounded"></div>
                <div className="w-4 h-4 bg-foreground/40 rounded"></div>
                <div className="w-4 h-4 bg-foreground/50 rounded"></div>
              </div>
            </div>

            {/* Documentation Card */}
            <div className="floating-card absolute top-[27%] left-[14%] hidden h-[98px] w-[130px] rounded-2xl border bg-card p-[15px] shadow-lg sm:block">
              <div className="text-xs text-muted-foreground mb-2">Docs</div>
              <div className="space-y-1">
                <div className="h-2 bg-muted rounded w-full"></div>
                <div className="h-2 bg-muted rounded w-3/4"></div>
                <div className="h-2 bg-muted rounded w-5/6"></div>
                <div className="h-2 bg-muted rounded w-2/3"></div>
              </div>
            </div>

            {/* Version Control */}
            <div className="floating-card absolute top-[9%] right-[18%] h-[91px] w-[104px] rounded-2xl border bg-card p-3 shadow-lg sm:right-[19%] sm:w-[119px] sm:p-[15px]">
              <div className="text-xs text-muted-foreground mb-2">Versions</div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="text-xs">v2.1.0</div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="text-xs">v2.0.5</div>
                </div>
              </div>
            </div>

            {/* Connecting Lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full overflow-visible opacity-20"
            >
              <defs>
                <linearGradient
                  id="lineGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.1"
                  />
                  <stop
                    offset="50%"
                    stopColor="currentColor"
                    stopOpacity="0.3"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0.1"
                  />
                </linearGradient>
              </defs>
              <line
                x1="50%"
                y1="50%"
                x2="20%"
                y2="20%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                className="motion-safe:animate-pulse"
              />
              <line
                x1="50%"
                y1="50%"
                x2="80%"
                y2="30%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                className="motion-safe:animate-pulse [animation-delay:500ms]"
              />
              <line
                x1="50%"
                y1="50%"
                x2="25%"
                y2="75%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                className="motion-safe:animate-pulse [animation-delay:1s]"
              />
              <line
                x1="50%"
                y1="50%"
                x2="75%"
                y2="80%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                className="motion-safe:animate-pulse [animation-delay:1500ms]"
              />
            </svg>

            {/* Background Particles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 896 500"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible fill-primary/20"
            >
              {[
                [307, 467],
                [849, 31],
                [536, 488],
                [271, 452],
                [696, 326],
                [573, 122],
                [196, 442],
                [765, 305],
                [71, 164],
                [895, 475],
                [428, 16],
                [667, 41],
                [394, 445],
                [768, 141],
                [65, 86],
                [631, 195],
                [853, 24],
                [271, 77],
                [651, 464],
                [198, 145],
              ].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="2" />
              ))}
            </svg>

            {/* Central Hub */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 z-10 flex size-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[22px] bg-gradient-to-br from-primary to-primary/70 text-3xl font-bold text-white shadow-2xl sm:size-[98px]"
            >
              <img
                src={sabaHubMark}
                alt=""
                className="peer"
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />
              <span className="hidden peer-[[hidden]]:block">S</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
