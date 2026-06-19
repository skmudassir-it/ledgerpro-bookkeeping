import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faHeart,
  faShield,
  faLightbulb,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about LedgerPro Bookkeeping — our team, mission, and values serving small businesses since 2013.",
};

const values = [
  {
    icon: faHeart,
    title: "Client-First Approach",
    desc: "Every client gets a dedicated account manager who knows their business inside and out.",
  },
  {
    icon: faShield,
    title: "Integrity & Accuracy",
    desc: "We maintain 99.8% accuracy across 150+ clients. Your numbers are always right.",
  },
  {
    icon: faLightbulb,
    title: "Proactive Strategy",
    desc: "We don't just report the past — we help you plan the future with forward-looking insights.",
  },
  {
    icon: faHandshake,
    title: "Long-Term Partnership",
    desc: "Our average client relationship spans 5+ years. We grow with your business.",
  },
];

const team = [
  { name: "Michael Torres", role: "Founder & Lead CPA", image: "/images/about/team-1.jpg", bio: "15 years of public accounting experience. Former Big 4 auditor turned small business advocate." },
  { name: "Priya Patel", role: "Senior Bookkeeper", image: "/images/about/team-2.jpg", bio: "QuickBooks Advanced Certified ProAdvisor. Specializes in retail & hospitality accounting." },
  { name: "James Chen", role: "Tax Specialist, EA", image: "/images/about/team-3.jpg", bio: "Enrolled Agent with expertise in small business taxation and IRS representation." },
  { name: "Angela Reyes", role: "Payroll Manager", image: "/images/about/team-4.jpg", bio: "10 years of multi-state payroll experience. Expert in compliance and employee onboarding." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">Our Story</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Numbers People Who Actually{" "}
              <span className="text-primary">Care</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              LedgerPro started with a simple belief: small businesses deserve the same 
              financial expertise as Fortune 500 companies — delivered with warmth, clarity, 
              and a genuine investment in their success.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="w-full h-80 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
              <img src="/images/about/office.jpg" alt="LedgerPro Office" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                From Solo Practice to Trusted Firm
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                In 2013, Michael Torres left his role at a Big 4 accounting firm with a 
                laptop and a mission. He saw too many small business owners overwhelmed 
                by their finances — making costly mistakes simply because they didn&apos;t have 
                the right support.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Today, LedgerPro is a team of 12 finance professionals serving over 150 
                businesses across Texas. We&apos;ve saved our clients millions in taxes, 
                prevented countless audit headaches, and — most importantly — given 
                business owners the confidence to focus on growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              What Drives Us Every Day
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title} className="glass-card text-center">
                <CardContent className="pt-8 pb-8">
                  <div className="flex size-14 mx-auto items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <FontAwesomeIcon icon={v.icon} className="size-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Our Team</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Meet Your Finance Partners
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} className="glass-card text-center overflow-hidden">
                <div className="w-full h-56 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <CardContent className="pt-5 pb-6">
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="text-xs text-muted-foreground mt-2">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to Work Together?
          </h2>
          <p className="mt-4 text-white/80 text-lg max-w-xl mx-auto">
            Let&apos;s talk about how LedgerPro can transform your business finances.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
