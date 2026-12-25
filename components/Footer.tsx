"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";

const navLinks = [
  ["About", "/about"], ["Projects", "/projects"], ["Gallery", "/gallery"],
  ["Guides", "/design-guides"], ["Materials We Use", "/material-standards"],
  ["Studios", "/dealers"], ["Careers", "/careers"], ["Company details", "/certifications"], ["Contact", "/contact"],
].map(([label, href]) => ({ label, href }));

const services = [
  ["Modular Kitchen", "/services/modular-kitchen"], ["Full Home Interior", "/services/home-interior"],
  ["Wardrobes", "/services/wardrobes"], ["False Ceiling", "/services/false-ceiling"],
  ["Office, Shop & Restaurant", "/services/office-fit-out"], ["Custom furniture", "/shop"], ["Design Styles", "/products"],
];

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/growmoreinterior", label: "Instagram" },
  { icon: Youtube, href: "https://youtu.be/vxCoqNvoD74", label: "YouTube project video" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Subtle orb */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, #C9A84C, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/gm-logo.png"
                alt="Grow More"
                className="h-12 w-auto object-contain bg-white p-1.5 rounded-md"
              />
            </div>
            <p className="text-background/70 font-light leading-relaxed mb-8 max-w-xs text-sm">
              Grow More Interior designs and builds home and commercial interiors in the Kathmandu Valley.
              Our team has worked in interiors since 2012 and has completed more than 250 projects.
            </p>
            <div className="mb-6 space-y-2 text-sm text-background/70">
              <p>Uttar Dhoka, Durbar Marg, Kathmandu-2</p>
              <p><a href="tel:+9779840801600">984-0801600</a> · <a href="https://wa.me/9779840801600">WhatsApp</a></p>
              <p><a href="mailto:info@growmoreinterior.com">info@growmoreinterior.com</a></p>
              <p>10:00 AM – 6:00 PM</p>
            </div>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-background/40 hover:text-primary hover:border-primary/40 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-background/40 mb-6 font-medium">
              Company
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-background/60 hover:text-primary transition-colors duration-300 font-light text-sm flex items-center gap-1.5 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5 translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-background/40 mb-6 font-medium">
              Services
            </p>
            <ul className="space-y-3">
              {services.map(([svc, href]) => (
                <li key={svc} className="text-background/60 font-light text-sm">
                  <Link href={href}>{svc}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/60 font-light">
          <p>© 2026 Grow More Interior Pvt. Ltd. · Reg. No. 282344/078/079 · PAN/VAT 610199783</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-background/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
