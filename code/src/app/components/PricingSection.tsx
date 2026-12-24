import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Badge } from "./ui/badge"
import { shopUrl } from "../studio-links"

const checkIcon = `${import.meta.env.BASE_URL}assets/d5f9ae27f16fe373.svg`

const plans = [
  {
    name: "Identity",
    price: "Starting at / Project-based Cost",
    description: "Early-stage brands & quick launches",
    features: [
      "Brand strategy & Logo",
      "Visual Identity & Guidelines",
      "Social/marketing templates",
      "1-2 week turnaround",
    ],
    cta: "Get Quote",
    popular: true,
  },
  {
    name: "Digital",
    price: "Custom scope",
    description: "Businesses building a full web presence",
    features: [
      "Everything in Identity",
      "UI/UX & Responsive web design",
      "Front-end dev & CMS",
      "E-commerce Ready",
      "Usage analytics",
    ],
    cta: "Book a Consultation",
    featured: true,
  },
  {
    name: "Partner",
    price: "Ongoing/Monthly",
    description: "Teams needing continuous creative output",
    features: [
      "Dedicated creative direction.",
      "Design systems & product Updates",
      "Campaign & motion contents",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    compact: true,
  },
]

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-16 px-4 pt-5 pb-[27px] sm:px-7"
    >
      <div className="mx-auto max-w-[1092px]">
        <div className="mb-[56px] text-center">
          <h2
            id="pricing-title"
            className="mb-[14px] text-[32px] leading-none font-normal tracking-tight md:text-[42px]"
          >
            Simple, transparent pricing
          </h2>
          <p className="text-[15.75px] leading-[24.5px] tracking-[-0.29px] text-muted-foreground">
            Whether you need a focused brand refresh, a full digital product, or
            ongoing creative support. We tailor each engagement to your scope.
          </p>
        </div>
        <div
          id="plans"
          className="mx-auto grid max-w-[1008px] scroll-mt-20 grid-cols-1 gap-7 md:grid-cols-3"
        >
          {plans.map((plan) => (
            <div key={plan.name} className="group relative">
              {plan.popular && (
                <Badge className="absolute -top-[10px] left-1/2 z-10 h-5 w-[84px] -translate-x-1/2 justify-center overflow-visible rounded-[7px] font-['Inter:Medium_Italic',sans-serif] text-[10.5px] italic tracking-[0.09px]">
                  Most Popular
                </Badge>
              )}
              <Card className="h-full gap-0 italic md:min-h-[461px] motion-safe:transition-transform motion-safe:duration-[450ms] motion-safe:ease-in-out motion-safe:group-hover:-translate-y-3 motion-safe:group-focus-within:-translate-y-3">
                <CardHeader className="gap-[23px] px-3 pt-[36px] text-center md:min-h-[193px]">
                  <CardTitle className="font-['Inter:Medium_Italic',sans-serif] text-[17.5px] leading-[24.5px] font-medium tracking-[-0.436px]">
                    {plan.name}
                  </CardTitle>
                  <p
                    className={`font-['Inter:Bold_Italic',sans-serif] text-[18px] font-bold ${
                      plan.featured
                        ? "leading-[21px] tracking-[-0.15px] text-primary"
                        : "leading-[31.5px] tracking-[0.236px]"
                    }`}
                  >
                    {plan.price}
                  </p>
                  <CardDescription
                    className={`font-['Inter:Italic',sans-serif] leading-[21px] tracking-[-0.15px] ${
                      plan.compact ? "text-[13px]" : "text-[14px]"
                    }`}
                  >
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col px-[21px] pt-4 [&:last-child]:pb-8 md:[&:last-child]:pb-[49px]">
                  <ul
                    className={`mb-7 font-['Inter:Italic',sans-serif] text-[12.25px] leading-[17.5px] tracking-[-0.018px] ${
                      plan.popular ? "space-y-3" : "space-y-2"
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-[11px]"
                      >
                        <img
                          src={checkIcon}
                          alt=""
                          className="shrink-0"
                          onError={(event) => {
                            event.currentTarget.hidden = true
                          }}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`mt-auto min-h-11 w-full font-['Inter:Medium_Italic',sans-serif] text-[12.25px] italic md:min-h-[32px] ${
                      plan.featured ? "" : "bg-[#1d1b20] hover:bg-[#1d1b20]/90"
                    }`}
                  >
                    <a href={shopUrl} target="_blank" rel="noreferrer">
                      {plan.cta}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
