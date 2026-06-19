"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowTrendUp,
  faDollarSign,
  faChartPie,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

interface Project {
  title: string;
  category: string;
  description: string;
  result: string;
  metric: string;
  image: string;
  icon: typeof faArrowTrendUp;
}

const projects: Project[] = [
  {
    title: "Tax Savings Overhaul for Green Leaf Cafe",
    category: "tax",
    description: "A popular Austin restaurant was overpaying taxes by $18,000 annually. We restructured their entity, optimized deductions, and re-filed amended returns for two prior years.",
    result: "Saved $18,000 in annual taxes plus $24,000 in refunds from amended returns.",
    metric: "$42,000 Saved",
    image: "/images/projects/project-1.jpg",
    icon: faDollarSign,
  },
  {
    title: "Payroll Migration for TechVantage Solutions",
    category: "payroll",
    description: "A fast-growing SaaS company with 45 employees needed to migrate from a legacy payroll system. We handled data migration, tax setup, and employee onboarding in 3 weeks.",
    result: "Zero payroll errors in 18 months. 100% on-time tax filings.",
    metric: "0 Errors",
    image: "/images/projects/project-2.jpg",
    icon: faChartPie,
  },
  {
    title: "Bookkeeping Cleanup for Park Retail Group",
    category: "bookkeeping",
    description: "A multi-location retail chain had 3 years of unreconciled books. Our team reconstructed records, reconciled 5,000+ transactions, and implemented ongoing processes.",
    result: "Clean books in 6 weeks. Identified $31,000 in missing vendor credits.",
    metric: "$31,000 Recovered",
    image: "/images/projects/project-3.jpg",
    icon: faDollarSign,
  },
  {
    title: "Audit Defense for Rodriguez Construction",
    category: "audit",
    description: "A commercial contractor faced an IRS audit. We prepared all documentation, reconstructed audit trails, and represented the client through the full process.",
    result: "Audit closed with zero findings. No additional tax liability.",
    metric: "Clean Audit",
    image: "/images/projects/project-4.jpg",
    icon: faArrowTrendUp,
  },
  {
    title: "Financial Reporting for BrightPath Dental",
    category: "advisory",
    description: "A dental practice with 3 locations needed clear financial visibility. We built custom KPI dashboards and monthly reporting packages.",
    result: "Owner identified $50K in annual cost savings within the first quarter.",
    metric: "$50K Savings",
    image: "/images/projects/project-5.jpg",
    icon: faDollarSign,
  },
  {
    title: "QuickBooks Migration for Statewide Logistics",
    category: "bookkeeping",
    description: "A logistics company migrating from spreadsheets to QuickBooks Online. We configured their chart of accounts, migrated 2 years of data, and trained staff.",
    result: "45% reduction in monthly close time. Real-time financial visibility.",
    metric: "45% Faster",
    image: "/images/projects/project-6.jpg",
    icon: faChartPie,
  },
];

const categories = [
  { value: "all", label: "All Projects" },
  { value: "tax", label: "Tax" },
  { value: "payroll", label: "Payroll" },
  { value: "bookkeeping", label: "Bookkeeping" },
  { value: "audit", label: "Audit" },
  { value: "advisory", label: "Advisory" },
];

export function ProjectsClient() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="secondary" className="mb-4">Case Studies</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Real Results, Real Impact
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              See how we&apos;ve helped businesses save money, stay compliant, and grow with confidence.
            </p>
          </div>

          {/* Filter Tabs */}
          <Tabs defaultValue="all" value={filter} onValueChange={(v: string | null) => setFilter(v || "all")} className="mb-10">
            <TabsList className="flex flex-wrap justify-center bg-transparent gap-2">
              {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value} className="rounded-full">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Project Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <Card key={project.title} className="glass-card transition-shadow hover:shadow-lg overflow-hidden">
                <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs capitalize">{project.category}</Badge>
                    <span className="text-sm font-bold text-primary">{project.metric}</span>
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-secondary">
                    Result: {project.result}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Want to Be Our Next Success Story?</h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Let&apos;s discuss how we can achieve similar results for your business.
          </p>
          <div className="mt-6">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="gap-2">
                Start Your Success Story
                <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
