import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="LedgerPro" className="h-7 mb-4 brightness-0 invert opacity-90" />
            <p className="text-sm text-slate-400 leading-relaxed">
              Professional bookkeeping and tax preparation services for small 
              businesses. We keep your books clean so you can focus on growth.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <FontAwesomeIcon icon={faLinkedin} className="size-4" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
                { href: "/projects", label: "Projects" },
                { href: "/pricing", label: "Pricing" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/services/bookkeeping", label: "Bookkeeping" },
                { href: "/services/tax-preparation", label: "Tax Preparation" },
                { href: "/services/payroll-management", label: "Payroll Management" },
                { href: "/services/financial-reporting", label: "Financial Reporting" },
                { href: "/services/business-advisory", label: "Business Advisory" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FontAwesomeIcon icon={faLocationDot} className="size-3.5 mt-0.5 text-slate-400" />
                <span className="text-slate-400">
                  123 Financial District<br />Suite 200, Austin, TX 78701
                </span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} className="size-3.5 text-slate-400" />
                <a href="tel:+1555***4567" className="text-slate-400 hover:text-white transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="size-3.5 text-slate-400" />
                <a href="mailto:hello@ledgerpro.com" className="text-slate-400 hover:text-white transition-colors">
                  hello@ledgerpro.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FontAwesomeIcon icon={faClock} className="size-3.5 mt-0.5 text-slate-400" />
                <span className="text-slate-400">
                  Mon–Fri: 8 AM – 6 PM<br />Sat: By appointment
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} LedgerPro Bookkeeping. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
