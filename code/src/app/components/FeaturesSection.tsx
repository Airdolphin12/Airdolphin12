import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Badge } from "./ui/badge"
import brandMark from "../../../assets/feature-brand.svg"
import creativeMark from "../../../assets/feature-creative.svg"
import teamMark from "../../../assets/feature-team.svg"
import gridArt from "../../../assets/ba7ea24ace0eba5fcc63d491a4226e2430ea1786.png"
import { GitBranch, Shield, Smartphone } from "lucide-react"

const features = [
  {
    icon: brandMark,
    title: "Brand Strategy & Identity",
    description:
      "Brand positioning, logo design, visual identity, typography, and guidelines.",
  },
  {
    icon: creativeMark,
    title: "Graphic Design & Visuals",
    description:
      "Marketing collateral, editorial and print design, social graphics, and ad creative.",
  },
  {
    icon: teamMark,
    title: "Web Design & Development",
    description:
      "Website strategy, UI craft, frontend engineering, and responsive web apps.",
  },
  {
    icon: GitBranch,
    title: "E-commerce & Platforms",
    description:
      "Track changes, manage releases, and maintain multiple versions of your design system.",
    badge: "Pro",
  },
  {
    icon: Shield,
    title: "UI/UX & Product Design",
    description:
      "Research, wireframing, prototyping, interfaces, design systems, and product flows.",
    badge: "Enterprise",
  },
  {
    icon: Smartphone,
    title: "Creative Direction & Content",
    description:
      "Art direction, campaigns, visual storytelling, motion, and digital production.",
    badge: "Core",
  },
]

function FeatureArt({ src, className }: { src: string className?: string }) {
  return (
    <img
      src={src}
      alt=""
      className={className}
      onError={(event) => {
        event.currentTarget.hidden = true
      }}
    />
  )
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative isolate scroll-mt-16 bg-white px-4 pt-5 pb-12"
    >
      <FeatureArt
        src={gridArt}
        className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-[0.32]"
      />
      <div className="mx-auto max-w-[1262px]">
        <div className="mb-12 text-center lg:mb-[56px]">
          <h2
            id="features-title"
            className="mb-[14px] scroll-mt-16 font-['Roboto:Bold',sans-serif] text-[32px] leading-tight font-bold tracking-[-0.68px] [font-variation-settings:'wdth'_100] md:text-[42px] md:leading-[42px]"
          >
            What we bring to the table.
          </h2>
          <p className="text-[15.75px] leading-[24.5px] tracking-[-0.29px] text-muted-foreground">
            Six areas of expertise. One creative vision. We combine strategic
            thinking, design craft-manship and technology to create meaningful
            solutions for businesses and people.
          </p>
        </div>
        <div className="mx-auto grid max-w-[815px] grid-cols-1 gap-[21px] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`gap-[21px] ${
                index < 3 ? "lg:min-h-[226px]" : "lg:min-h-[214px]"
              }`}
            >
              <CardHeader className="gap-3 px-[21px] pt-[21px]">
                <div className="flex h-7 items-center justify-between">
                  {typeof feature.icon === "string" ? (
                    <FeatureArt src={feature.icon} />
                  ) : (
                    <feature.icon
                      aria-hidden="true"
                      className="size-7 text-primary"
                    />
                  )}
                  {feature.badge && (
                    <Badge
                      variant="secondary"
                      className="overflow-visible text-xs"
                    >
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-[15.75px] leading-[24.5px]">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-[21px]">
                <CardDescription className="text-[14px] leading-[21px]">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
