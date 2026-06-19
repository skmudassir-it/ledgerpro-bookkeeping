import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faFileInvoiceDollar,
  faUsers,
  faChartLine,
  faLightbulb,
  faSearch,
  faLaptop,
  faCheckCircle,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface Service {
  icon: IconDefinition;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  benefits: string[];
  image: string;
}

const services: Record<string, Service> = {
  bookkeeping: {
    icon: faBook,
    title: "Bookkeeping",
    description: "Comprehensive monthly bookkeeping to keep your finances organized and audit-ready.",
    longDescription: "Our bookkeeping service handles every aspect of your day-to-day financial record-keeping. We reconcile accounts, manage payables and receivables, and maintain a clean general ledger — so your books are always accurate, current, and audit-ready.",
    image: "/images/services/bookkeeping.jpg",
    features: [
      "Monthly bank & credit card reconciliation",
      "Accounts payable & receivable management",
      "General ledger maintenance & cleanup",
      "Financial statement preparation",
      "Sales tax tracking & filing",
      "Cloud-based document management",
    ],
    benefits: [
      "Never miss a deduction or expense",
      "Real-time financial visibility",
      "Stress-free tax season",
      "Clean books for lenders & investors",
    ],
  },
  "tax-preparation": {
    icon: faFileInvoiceDollar,
    title: "Tax Preparation",
    description: "Strategic tax planning and preparation for individuals and businesses.",
    longDescription: "Tax preparation at LedgerPro goes beyond filing returns. We take a proactive, year-round approach to minimize your tax liability while keeping you fully compliant. Our Enrolled Agents can represent you before the IRS if needed.",
    image: "/images/services/tax-preparation.jpg",
    features: [
      "Individual & business tax return filing",
      "Year-round tax planning & strategy",
      "IRS audit representation & support",
      "Estimated tax payment calculations",
      "Tax credit & deduction maximization",
      "Multi-state tax compliance",
    ],
    benefits: [
      "Average client savings of $12,000+ annually",
      "Peace of mind with audit protection",
      "Quarterly proactive check-ins",
      "Entity structure optimization",
    ],
  },
  "payroll-management": {
    icon: faUsers,
    title: "Payroll Management",
    description: "Full-service payroll processing with tax compliance and employee self-service.",
    longDescription: "Running payroll shouldn't be a headache. We handle everything — processing, tax filings, year-end forms, and employee onboarding — so you can focus on your team, not the paperwork.",
    image: "/images/services/payroll-management.jpg",
    features: [
      "Payroll processing & direct deposit",
      "Federal & state payroll tax filings",
      "W-2 & 1099 preparation & distribution",
      "New hire reporting & onboarding",
      "Employee self-service portal",
      "Garnishments & deductions handling",
    ],
    benefits: [
      "Zero payroll tax penalties",
      "Employees love the self-service portal",
      "Seamless new hire onboarding",
      "Integration with QuickBooks & Xero",
    ],
  },
  "financial-reporting": {
    icon: faChartLine,
    title: "Financial Reporting",
    description: "Clear, actionable financial reports that help you make better business decisions.",
    longDescription: "Numbers are only valuable if they tell a story. Our financial reporting service transforms raw data into clear, visual reports and dashboards that help you understand exactly where your business stands and where it's headed.",
    image: "/images/services/financial-reporting.jpg",
    features: [
      "Monthly P&L & balance sheet reports",
      "Cash flow analysis & forecasting",
      "Custom KPI dashboards",
      "Budget vs. actual variance analysis",
      "Department & project profitability tracking",
      "Investor-ready financial packages",
    ],
    benefits: [
      "Make data-driven decisions",
      "Spot cash flow issues before they happen",
      "Impress investors with professional reports",
      "Track profitability by project & department",
    ],
  },
  "business-advisory": {
    icon: faLightbulb,
    title: "Business Advisory",
    description: "Strategic guidance to optimize profitability and accelerate growth.",
    longDescription: "Beyond the books, we serve as your strategic financial partner. From scaling your business to planning an exit, our advisory services give you the insight and roadmaps you need to make confident decisions at every stage.",
    image: "/images/services/business-advisory.jpg",
    features: [
      "Business structure & entity planning",
      "Growth strategy & scaling roadmaps",
      "Profitability analysis & optimization",
      "Cash management & working capital strategy",
      "Merger & acquisition support",
      "Exit planning & succession consulting",
    ],
    benefits: [
      "Scalable growth framework",
      "Optimized profit margins",
      "Confident exit or succession",
      "Strategic partner, not just a vendor",
    ],
  },
  "audit-support": {
    icon: faSearch,
    title: "Audit Support",
    description: "Pre-audit preparation, documentation, and professional representation.",
    longDescription: "Facing an audit can be stressful — but it doesn't have to be. Our team prepares your documentation, reconstructs audit trails, and serves as your professional representative throughout the entire process.",
    image: "/images/services/audit-support.jpg",
    features: [
      "Pre-audit readiness assessment",
      "Document compilation & organization",
      "Audit trail reconstruction",
      "Liaison with external auditors",
      "IRS & state audit representation",
      "Post-audit remediation planning",
    ],
    benefits: [
      "Professional representation reduces stress",
      "Higher likelihood of clean audit outcome",
      "Faster resolution with organized documentation",
      "Preventative measures for future audits",
    ],
  },
  "quickbooks-setup": {
    icon: faLaptop,
    title: "QuickBooks Setup",
    description: "Expert QuickBooks configuration, training, and ongoing support.",
    longDescription: "QuickBooks is powerful — when set up correctly. Our certified ProAdvisors configure QuickBooks to match your exact business needs, migrate your data seamlessly, and train your team to use it confidently.",
    image: "/images/services/quickbooks-setup.jpg",
    features: [
      "QuickBooks Online & Desktop setup",
      "Chart of accounts configuration",
      "Third-party app integrations",
      "Staff training & onboarding",
      "Data migration & cleanup",
      "Ongoing support & troubleshooting",
    ],
    benefits: [
      "Setup tailored to your industry",
      "Clean migration from any platform",
      "Your team becomes self-sufficient",
      "Ongoing support when you need it",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="size-3" />
            All Services
          </Link>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <FontAwesomeIcon icon={service.icon} className="size-5" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{service.title}</h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {service.longDescription}
              </p>

              {/* Features */}
              <h2 className="text-xl font-semibold mt-12 mb-4">What&apos;s Included</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <FontAwesomeIcon icon={faCheckCircle} className="size-4 text-secondary mt-0.5 shrink-0" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              {/* Image */}
              <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center overflow-hidden mb-8">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>

              {/* Benefits Card */}
              <Card className="glass-card">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">Key Benefits</h3>
                  <ul className="space-y-3">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <FontAwesomeIcon icon={faCheckCircle} className="size-4 text-secondary mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t">
                    <Link href="/contact" className="inline-flex w-full">
                      <Button className="w-full">Get Started</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
