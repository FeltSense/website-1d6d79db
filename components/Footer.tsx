import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'General Dentistry', href: '/services/general' },
      { label: 'Cosmetic Dentistry', href: '/services/cosmetic' },
      { label: 'Pediatric Care', href: '/services/pediatric' },
      { label: 'Emergency Services', href: '/services/emergency' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Patient Reviews', href: '/reviews' },
      { label: 'Careers', href: '/careers' },
    ],
    support: [
      { label: 'New Patients', href: '/new-patients' },
      { label: 'Insurance & Billing', href: '/insurance' },
      { label: 'Patient Resources', href: '/resources' },
      { label: 'Contact Us', href: '/contact' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block group">
              <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-primary-400">
                Blalock Dental Clinic PC
              </h3>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-sm">
              Experience exceptional dental care with Houston's premier 5-star rated dental clinic. 
              Advanced technology meets compassionate service for your entire family.
            </p>
            
            {/* Contact Info */}
            <div className="mt-8 space-y-3">
              <a 
                href="tel:+1234567890" 
                className="flex items-center gap-3 text-sm transition-colors hover:text-primary-400"
              >
                <Phone className="w-4 h-4 text-primary-500" />
                <span>(123) 456-7890</span>
              </a>
              <a 
                href="mailto:info@blalockdental.com" 
                className="flex items-center gap-3 text-sm transition-colors hover:text-primary-400"
              >
                <Mail className="w-4 h-4 text-primary-500" />
                <span>info@blalockdental.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span>123 Dental Way, Houston, TX 77001</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 text-slate-400 transition-all hover:bg-primary-500 hover:text-white hover:scale-105"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:gap-12">
            {/* Services */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                Services
              </h4>
              <ul className="mt-6 space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                Company
              </h4>
              <ul className="mt-6 space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                Support
              </h4>
              <ul className="mt-6 space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              © {currentYear} Blalock Dental Clinic PC. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-sm text-slate-500 transition-colors hover:text-primary-400"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-slate-500 transition-colors hover:text-primary-400"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}