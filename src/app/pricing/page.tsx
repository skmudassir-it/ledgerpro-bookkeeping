import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing for bookkeeping, tax preparation, payroll, and advisory services. Plans starting at $299/month.",
};

const plans = [
  {
    name: "Starter",
    price: "$299",
    period: "/month",
    description: "Perfect for solo entrepreneurs and freelancers getting started.",
    features: [
      "Monthly bank reconciliation",
      "P&L & balance sheet reports",
      "Annual tax preparation",
      "QuickBooks setup & support",
      "Dedicated account manager",
      "Email support (24h response)",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$599",
    period: "/month",
    description: "Ideal for growing small businesses with employees.",
    features: [
      "Everything in Starter",
      "Payroll for up to 10 employees",
      "Accounts payable/receivable",
      "Monthly financial review calls",
      "Sales tax tracking & filing",
      "Priority support (4h response)",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For established businesses needing comprehensive financial management.",
    features: [
      "Everything in Growth",
      "Unlimited payroll employees",
      "CFO-level advisory services",
      "Custom KPI dashboards",
      "Audit representation",
      "Dedicated finance team",
    ],
    highlighted: false,
  },
];

const addOns = [
  { service: "Catch-Up Bookkeeping", price: "From $500", description: "Cleanup & reconciliation of past periods" },
  { service: "IRS Audit Representation", price: "From $1,200", description: "Full representation for federal audits" },
  { service: "Business Entity Setup", price: "From $800", description: "LLC, S-Corp, or C-Corp formation" },
  { service: "Multi-State Tax Filing", price: "$150/state", description: "Additional state tax return preparation" },
  { service: "QuickBooks Training", price: "$200/session", description: "2-hour personalized training session" },
  { service: "Financial Forecasting", price: "From $600", description: "12-month cash flow & growth projections" },
];

export default function PricingPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              No hidden fees. No surprise invoices. Just clear pricing that scales with your business.
            </p>
          </div>

          {/* Plan Cards */}
          <div className="grid gap-6 lg:grid-cols-3 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`glass-card transition-shadow hover:shadow-lg ${
                  plan.highlighted ? "ring-2 ring-primary scale-[1.02]" : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-primary text-primary-foreground text-center text-xs font-semibold py-1.5">
                    MOST POPULAR
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <FontAwesomeIcon icon={faCheck} className="size-3.5 text-secondary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex w-full">
                    <Button
                      className="w-full"
                      variant={plan.highlighted ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="secondary" className="mb-4">Add-On Services</Badge>
            <h2 className="text-3xl font-bold tracking-tight">
              Need Something Extra?
            </h2>
            <p className="mt-4 text-muted-foreground">
              These services can be added to any plan or purchased individually.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead className="w-32">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {addOns.map((item) => (
                  <TableRow key={item.service}>
                    <TableCell>
                      <div className="font-medium">{item.service}</div>
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    </TableCell>
                    <TableCell className="text-primary font-semibold">{item.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Not Sure Which Plan Fits?
          </h2>
          <p className="mt-4 text-white/80 text-lg max-w-xl mx-auto">
            Let&apos;s chat about your needs and we&apos;ll recommend the right package for your business.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 gap-2">
                Talk to Us
                <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
