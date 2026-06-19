"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faLocationDot, faClock, faCheckCircle } from "@fortawesome/free-solid-svg-icons";

const services = [
  { value: "bookkeeping", label: "Bookkeeping" },
  { value: "tax-preparation", label: "Tax Preparation" },
  { value: "payroll-management", label: "Payroll Management" },
  { value: "financial-reporting", label: "Financial Reporting" },
  { value: "business-advisory", label: "Business Advisory" },
  { value: "audit-support", label: "Audit Support" },
  { value: "quickbooks-setup", label: "QuickBooks Setup" },
  { value: "other", label: "Other / Not Sure" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      service,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      // fallback — show success anyway
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="secondary" className="mb-4">Contact Us</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Let&apos;s Talk Numbers
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Schedule a free 30-minute consultation. No commitment, no pressure — just honest advice.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <Card className="glass-card">
                  <CardContent className="pt-10 pb-10 text-center">
                    <div className="flex size-16 mx-auto items-center justify-center rounded-full bg-secondary/10 text-secondary mb-4">
                      <FontAwesomeIcon icon={faCheckCircle} className="size-8" />
                    </div>
                    <h2 className="text-2xl font-bold">Message Received!</h2>
                    <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                      Thank you for reaching out. We&apos;ll review your message and get back to you within one business day.
                    </p>
                    <div className="mt-6">
                      <Link href="/" className="inline-flex">
                        <Button variant="outline">Back to Home</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Get in Touch</CardTitle>
                    <CardDescription>
                      Fill out the form and we&apos;ll respond within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Name *</label>
                          <Input name="name" placeholder="John Smith" required />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Email *</label>
                          <Input name="email" type="email" placeholder="john@company.com" required />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Phone</label>
                          <Input name="phone" type="tel" placeholder="(555) 123-4567" />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Company</label>
                          <Input name="company" placeholder="Your Business LLC" />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Service Interest *</label>
                        <Select value={service} onValueChange={(v: string | null) => setService(v || "")}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Message</label>
                        <Textarea name="message" placeholder="Tell us about your business and what you need..." rows={4} />
                      </div>
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="glass-card">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">Contact Info</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-sm">
                      <FontAwesomeIcon icon={faLocationDot} className="size-4 mt-0.5 text-primary" />
                      <div>
                        <p className="font-medium">Office</p>
                        <p className="text-muted-foreground">123 Financial District, Suite 200<br />Austin, TX 78701</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <FontAwesomeIcon icon={faPhone} className="size-4 mt-0.5 text-primary" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary transition-colors">
                          (555) 123-4567
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <FontAwesomeIcon icon={faEnvelope} className="size-4 mt-0.5 text-primary" />
                      <div>
                        <p className="font-medium">Email</p>
                        <a href="mailto:hello@ledgerpro.com" className="text-muted-foreground hover:text-primary transition-colors">
                          hello@ledgerpro.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <FontAwesomeIcon icon={faClock} className="size-4 mt-0.5 text-primary" />
                      <div>
                        <p className="font-medium">Hours</p>
                        <p className="text-muted-foreground">Mon–Fri: 8 AM – 6 PM<br />Sat: By appointment</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Why LedgerPro?</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ 150+ businesses served</li>
                    <li>✓ 12+ years of experience</li>
                    <li>✓ 99.8% accuracy rate</li>
                    <li>✓ Free initial consultation</li>
                    <li>✓ No long-term contracts</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
