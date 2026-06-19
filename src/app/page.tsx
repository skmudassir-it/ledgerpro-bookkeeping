"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faFileInvoiceDollar,
  faUsers,
  faChartLine,
  faLightbulb,
  faSearch,
  faLaptop,
  faArrowRight,
  faCheckCircle,
  faStar,
  faQuoteLeft,
} from "@fortawesome/free-solid-svg-icons";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";

const services = [
  { icon: faBook, title: "Bookkeeping", description: "Monthly reconciliation, accounts payable/receivable, and general ledger maintenance.", slug: "bookkeeping" },
  { icon: faFileInvoiceDollar, title: "Tax Preparation", description: "Individual and business tax returns, strategic planning, and IRS representation.", slug: "tax-preparation" },
  { icon: faUsers, title: "Payroll Management", description: "Full-service payroll processing, tax filings, and employee onboarding support.", slug: "payroll-management" },
  { icon: faChartLine, title: "Financial Reporting", description: "Profit & loss statements, balance sheets, cash flow analysis, and KPIs.", slug: "financial-reporting" },
  { icon: faLightbulb, title: "Business Advisory", description: "Growth strategy, budgeting, forecasting, and profitability optimization.", slug: "business-advisory" },
  { icon: faSearch, title: "Audit Support", description: "Pre-audit preparation, documentation, and liaison with external auditors.", slug: "audit-support" },
];

const testimonials = [
  { name: "Sarah Chen", role: "Owner, Green Leaf Cafe", quote: "LedgerPro saved us $18,000 in taxes last year. Their team found deductions our previous accountant missed entirely.", rating: 5 },
  { name: "Marcus Williams", role: "CEO, TechVantage Solutions", quote: "Switching payroll to LedgerPro was the best decision. Zero errors in 18 months. Our employees love the portal.", rating: 5 },
  { name: "Jennifer Park", role: "Founder, Park Retail Group", quote: "Three years with LedgerPro and our books have never been cleaner. The monthly reports actually make sense now.", rating: 5 },
  { name: "David Rodriguez", role: "Owner, Rodriguez Construction", quote: "LedgerPro handled our audit preparation flawlessly. Passed with zero findings. Can't recommend them enough.", rating: 5 },
];

const stats = [
  { value: "150+", label: "Businesses Served" },
  { value: "12+", label: "Years Experience" },
  { value: "$4.2M", label: "Tax Savings Found" },
  { value: "99.8%", label: "Accuracy Rate" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(13,148,136,0.08),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
              📊 Trusted by 150+ Small Businesses
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Books That Build{" "}
              <span className="text-primary">Confidence</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Professional bookkeeping, tax preparation, and payroll services for small
              businesses. We handle the numbers so you can focus on what you do best — 
              running your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex">
                <Button size="lg" className="gap-2">
                  Get a Free Consultation
                  <FontAwesomeIcon icon={faArrowRight} className="size-4" />
                </Button>
              </Link>
              <Link href="/services" className="inline-flex">
                <Button variant="outline" size="lg">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Our Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything Your Business Needs
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              From daily bookkeeping to strategic tax planning — we cover the full financial spectrum.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <Card className="glass-card transition-shadow hover:shadow-lg h-full group cursor-pointer">
                  <CardHeader>
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-3">
                      <FontAwesomeIcon icon={s.icon} className="size-5" />
                    </div>
                    <CardTitle>{s.title}</CardTitle>
                    <CardDescription>{s.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex">
              <Button variant="outline" className="gap-2">
                View All Services
                <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-72 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
                <img src="/images/about/team.jpg" alt="LedgerPro Team" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <Badge variant="secondary" className="mb-4">About Us</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Accounting With a Personal Touch
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Founded in 2013, LedgerPro has grown from a solo practice into a 
                full-service bookkeeping firm serving over 150 small businesses across 
                Texas. We believe every business deserves enterprise-grade financial 
                management — without the enterprise price tag.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Certified QuickBooks ProAdvisors",
                  "IRS Enrolled Agents on staff",
                  "Custom financial dashboards",
                  "Dedicated account manager for every client",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <FontAwesomeIcon icon={faCheckCircle} className="size-4 text-secondary mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/about" className="inline-flex">
                  <Button variant="outline" className="gap-2">
                    Learn More About Us
                    <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Trusted by Business Owners
            </h2>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="mt-4 text-white/80 text-lg max-w-xl mx-auto">
            Schedule a free 30-minute consultation and discover how LedgerPro can save you time, money, and stress.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Free Consultation
              </Button>
            </Link>
            <Link href="/pricing" className="inline-flex">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function TestimonialCarousel({ testimonials }: { testimonials: { name: string; role: string; quote: string; rating: number }[] }) {
  const plugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));

  return (
    <Carousel plugins={[plugin.current]} opts={{ loop: true, align: "start" }} className="max-w-4xl mx-auto">
      <CarouselContent>
        {testimonials.map((t, i) => (
          <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
            <Card className="glass-card h-full">
              <CardContent className="pt-6">
                <FontAwesomeIcon icon={faQuoteLeft} className="size-6 text-primary/30 mb-3" />
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t.quote}</p>
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FontAwesomeIcon key={j} icon={faStar} className="size-3 text-amber-400" />
                  ))}
                </div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex -left-10" />
      <CarouselNext className="hidden md:flex -right-10" />
    </Carousel>
  );
}
