import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface Service {
  icon: IconDefinition;
  title: string;
  description: string;
  slug: string;
  features: string[];
  image: string;
}

const services: Service[] = [
  {
    icon: faBook,
    title: "Bookkeeping",
    description: "Comprehensive monthly bookkeeping to keep your finances organized and audit-ready.",
    slug: "bookkeeping",
    image: "/images/services/bookkeeping.jpg",
    features: [
      "Monthly bank & credit card reconciliation",
      "Accounts payable & receivable management",
      "General ledger maintenance & cleanup",
      "Financial statement preparation",
      "Sales tax tracking & filing",
      "Cloud-based document management",
    ],
  },
  {
    icon: faFileInvoiceDollar,
    title: "Tax Preparation",
    description: "Strategic tax planning and preparation for individuals and businesses.",
    slug: "tax-preparation",
    image: "/images/services/tax-preparation.jpg",
    features: [
      "Individual & business tax return filing",
      "Year-round tax planning & strategy",
      "IRS audit representation & support",
      "Estimated tax payment calculations",
      "Tax credit & deduction maximization",
      "Multi-state tax compliance",
    ],
  },
  {
    icon: faUsers,
    title: "Payroll Management",
    description: "Full-service payroll processing with tax compliance and employee self-service.",
    slug: "payroll-management",
    image: "/images/services/payroll-management.jpg",
    features: [
      "Payroll processing & direct deposit",
      "Federal & state payroll tax filings",
      "W-2 & 1099 preparation & distribution",
      "New hire reporting & onboarding",
      "Employee self-service portal",
      "Garnishments & deductions handling",
    ],
  },
  {
    icon: faChartLine,
    title: "Financial Reporting",
    description: "Clear, actionable financial reports that help you make better business decisions.",
    slug: "financial-reporting",
    image: "/images/services/financial-reporting.jpg",
    features: [
      "Monthly P&L & balance sheet reports",
      "Cash flow analysis & forecasting",
      "Custom KPI dashboards",
      "Budget vs. actual variance analysis",
      "Department & project profitability tracking",
      "Investor-ready financial packages",
    ],
  },
  {
    icon: faLightbulb,
    title: "Business Advisory",
    description: "Strategic guidance to optimize profitability and accelerate growth.",
    slug: "business-advisory",
    image: "/images/services/business-advisory.jpg",
    features: [
      "Business structure & entity planning",
      "Growth strategy & scaling roadmaps",
      "Profitability analysis & optimization",
      "Cash management & working capital strategy",
      "Merger & acquisition support",
      "Exit planning & succession consulting",
    ],
  },
  {
    icon: faSearch,
    title: "Audit Support",
    description: "Pre-audit preparation, documentation, and professional representation.",
    slug: "audit-support",
    image: "/images/services/audit-support.jpg",
    features: [
      "Pre-audit readiness assessment",
      "Document compilation & organization",
      "Audit trail reconstruction",
      "Liaison with external auditors",
      "IRS & state audit representation",
      "Post-audit remediation planning",
    ],
  },
  {
    icon: faLaptop,
    title: "QuickBooks Setup",
    description: "Expert QuickBooks configuration, training, and ongoing support.",
    slug: "quickbooks-setup",
    image: "/images/services/quickbooks-setup.jpg",
    features: [
      "QuickBooks Online & Desktop setup",
      "Chart of accounts configuration",
      "Third-party app integrations",
      "Staff training & onboarding",
      "Data migration & cleanup",
      "Ongoing support & troubleshooting",
    ],
  },
];

export const metadata: Metadata = {
  title: "Services",
  description: "Professional bookkeeping, tax preparation, payroll, and financial advisory services for small businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Our Services</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Complete Financial Services
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              From daily bookkeeping to strategic advisory — we handle every aspect of your business finances.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <Card className="glass-card transition-shadow hover:shadow-lg h-full group cursor-pointer overflow-hidden">
                  <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  </div>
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
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Not Sure Which Service You Need?</h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Schedule a free consultation and we&apos;ll help you build the right financial package for your business.
          </p>
          <div className="mt-6">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="gap-2">
                Free Consultation
                <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
