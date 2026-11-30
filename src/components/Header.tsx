"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, Menu, X, ArrowRight, ExternalLink } from "lucide-react";

interface SubNavItem {
  label: string;
  href?: string;
  isExternal?: boolean;
  children?: {
    label: string;
    href: string;
    isExternal?: boolean;
  }[];
}

interface NavGroup {
  name: string;
  href?: string;
  dropdown?: SubNavItem[];
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeFlyout, setActiveFlyout] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navGroups: NavGroup[] = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      dropdown: [
        { label: "SIS In Brief", href: "/frontend/aboutus" },
        { label: "Founder & CEO", href: "/frontend/ceo" },
        { label: "Management Committee", href: "/frontend/management" },
        { label: "Advisor Committee", href: "/frontend/advisor" },
        { label: "Sharia Committee", href: "/frontend/sharia" },
        { label: "Academic Head", href: "/frontend/head" },
        { label: "Academic Team", href: "/frontend/academic-team" },
        { label: "Admin Team", href: "/frontend/admin-team" },
        { label: "Support Team", href: "/frontend/support-team" },
        { label: "Recognition in Details", href: "/frontend/recognition" },
        { label: "School Notices", href: "/frontend/notices" },
        { label: "Appointment with CEO", href: "/frontend/appointment-ceo" },
        { label: "School Feedback", href: "/frontend/feedback" },
        { label: "Frequently Asked Questions", href: "/frontend/faq" },
        { label: "Contact Us", href: "/frontend/contact" },
      ],
    },
    {
      name: "Our Projects",
      dropdown: [
        { label: "Spectrum EduCare", href: "https://spectrumeducareltd.com/" },
        { label: "Senior Citizen Care Home", href: "https://yellowgreen-alligator-946551.hostingersite.com/" },
        {
          label: "School of Integrated Thoughts",
          href: "https://sitinstitute.org/",
          isExternal: true,
        },
      ],
    },
    {
      name: "School Facilities",
      dropdown: [
        { label: "Campus Facilities & Infrastructure", href: "/frontend/campus-facilities" },
        { label: "Academic Curriculum", href: "/frontend/curriculum" },
        { label: "Modern Library", href: "/frontend/library" },
        {
          label: "Lab Facilities",
          children: [
            { label: "Science Lab", href: "/frontend/science-lab" },
            { label: "ICT Facility", href: "/frontend/computer-lab" },
          ],
        },
        {
          label: "Club Facilities",
          children: [
            { label: "Overview & Hub", href: "/frontend/club-facilities" },
            { label: "Sports Club", href: "/frontend/sports-club" },
            { label: "Language Club", href: "/frontend/language-club" },
          ],
        },
        {
          label: "ECA Facilities",
          children: [
            { label: "Study Tours", href: "/frontend/study-tour" },
            { label: "Field Trips", href: "/frontend/field-trip" },
          ],
        },
      ],
    },
    {
      name: "Admission",
      dropdown: [
        { label: "Prospectus Overview & PDF", href: "/frontend/prospectus" },
        { label: "Academic Sessions (June & Jan)", href: "/frontend/academic-sessions" },
        { label: "Admission Procedures", href: "/frontend/admission-procedures" },
        { label: "Get Started / Apply Online", href: "/frontend/apply" },
        { label: "Online Payment Guide", href: "/frontend/online-payment" },
        { label: "Waiver & Financial Aid", href: "/frontend/waiver" },
        {
          label: "Eximus Admission Form",
          href: "https://www.eximusedu.com/",
          isExternal: true,
        },
      ],
    },
    {
      name: "Media & Publication",
      dropdown: [
        { label: "Blogs & Articles", href: "/frontend/blogs" },
        { label: "Photo Gallery", href: "/frontend/photo-gallery" },
        { label: "Spectrum TV", href: "/frontend/spectrum-tv" },
        { label: "Events & Calendar", href: "/frontend/events" },
        { label: "Career at SIS", href: "/frontend/career" },
      ],
    },
    {
      name: "Login",
      dropdown: [
        {
          label: "Management Login",
          href: "https://www.eximusedu.com/",
          isExternal: true,
        },
        {
          label: "Teachers & Employee Login",
          href: "https://www.eximusedu.com/",
          isExternal: true,
        },
        {
          label: "Student Portal Login",
          href: "https://www.eximusedu.com/",
          isExternal: true,
        },
      ],
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2.5"
          : "bg-white border-b border-gray-100 py-3.5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-44 md:w-56 h-12 flex items-center">
            <Image
              src="/images/logo.png"
              alt="Spectrum International School Logo"
              width={220}
              height={50}
              priority
              style={{ width: "auto", height: "auto" }}
              className="object-contain max-h-12"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navGroups.map((group) => {
            if (!group.dropdown) {
              return (
                <Link
                  key={group.name}
                  href={group.href || "/"}
                  className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-[#FC800A] transition-colors rounded-md"
                >
                  {group.name}
                </Link>
              );
            }

            return (
              <div
                key={group.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(group.name)}
                onMouseLeave={() => {
                  setActiveDropdown(null);
                  setActiveFlyout(null);
                }}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-700 group-hover:text-[#FC800A] transition-colors rounded-md"
                >
                  {group.name}
                  <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-gray-400 group-hover:text-[#FC800A]" />
                </button>

                {/* Dropdown Menu */}
                <div
                  className={`absolute left-0 top-full pt-2 w-64 transition-all duration-200 ${
                    activeDropdown === group.name
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible translate-y-1 pointer-events-none"
                  }`}
                >
                  <div
                    className={`bg-white rounded-xl shadow-xl border border-gray-100 p-2 ${
                      group.dropdown.some((item) => Boolean(item.children && item.children.length > 0))
                        ? "overflow-visible"
                        : "max-h-[80vh] overflow-y-auto"
                    }`}
                  >
                    {group.dropdown.map((subItem) => {
                      if (subItem.children && subItem.children.length > 0) {
                        const isFlyoutOpen = activeFlyout === subItem.label;
                        return (
                          <div
                            key={subItem.label}
                            className="relative group/sub"
                            onMouseEnter={() => setActiveFlyout(subItem.label)}
                            onMouseLeave={() => setActiveFlyout(null)}
                          >
                            <button
                              type="button"
                              aria-haspopup="true"
                              aria-expanded={isFlyoutOpen}
                              className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-700 hover:bg-orange-50 hover:text-[#BF5700] rounded-lg transition-colors text-left group-hover/sub:bg-orange-50 group-hover/sub:text-[#BF5700]"
                            >
                              <span>{subItem.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover/sub:text-[#BF5700] transition-transform group-hover/sub:translate-x-0.5" />
                            </button>

                            {/* Flyout Menu */}
                            <div
                              className={`absolute left-full top-0 pl-1.5 -ml-1 w-56 z-50 transition-all duration-150 ${
                                isFlyoutOpen
                                  ? "opacity-100 visible translate-x-0 pointer-events-auto"
                                  : "opacity-0 invisible -translate-x-1 pointer-events-none group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:pointer-events-auto"
                              }`}
                            >
                              <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-2">
                                {subItem.children.map((child) =>
                                  child.isExternal ? (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-700 hover:bg-orange-50 hover:text-[#BF5700] rounded-lg transition-colors group/item"
                                    >
                                      <span>{child.label}</span>
                                      <ExternalLink className="w-3 h-3 text-gray-400 group-hover/item:text-[#BF5700]" />
                                    </a>
                                  ) : (
                                    <Link
                                      key={child.label}
                                      href={child.href}
                                      className="block px-3 py-2 text-xs font-medium text-gray-700 hover:bg-orange-50 hover:text-[#BF5700] rounded-lg transition-colors"
                                    >
                                      {child.label}
                                    </Link>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      }

                      if (subItem.isExternal) {
                        return (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-700 hover:bg-orange-50 hover:text-[#BF5700] rounded-lg transition-colors group/item"
                          >
                            <span>{subItem.label}</span>
                            <ExternalLink className="w-3 h-3 text-gray-400 group-hover/item:text-[#BF5700]" />
                          </a>
                        );
                      }
                      return (
                        <Link
                          key={subItem.label}
                          href={subItem.href!}
                          className="block px-3 py-2 text-xs font-medium text-gray-700 hover:bg-orange-50 hover:text-[#BF5700] rounded-lg transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* CTA and Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/frontend/apply"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#BF5700] to-[#FC800A] text-white text-xs font-bold shadow-md hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Apply Online</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#BF5700] transition-colors rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bottom-0 bg-white z-50 overflow-y-auto px-4 py-6 border-t border-gray-100 flex flex-col justify-between shadow-2xl">
          <div className="space-y-4">
            {navGroups.map((group) => (
              <div key={group.name} className="border-b border-gray-100 pb-2">
                {group.dropdown ? (
                  <details className="group">
                    <summary className="flex items-center justify-between py-2 text-base font-semibold text-gray-800 cursor-pointer list-none">
                      {group.name}
                      <ChevronDown className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="pl-4 py-2 space-y-2 bg-gray-50/70 rounded-lg mt-1">
                      {group.dropdown.map((subItem) => {
                        if (subItem.children && subItem.children.length > 0) {
                          return (
                            <div key={subItem.label} className="py-1">
                              <div className="flex items-center gap-1.5 px-1 py-1 text-xs font-bold uppercase tracking-wider text-gray-500">
                                <span>{subItem.label}</span>
                                <ChevronRight className="w-3 h-3 text-[#BF5700]" />
                              </div>
                              <div className="pl-3 mt-1 space-y-1.5 border-l-2 border-orange-200 ml-1.5">
                                {subItem.children.map((child) =>
                                  child.isExternal ? (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="flex items-center justify-between py-1 text-sm text-gray-600 hover:text-[#BF5700]"
                                    >
                                      <span>{child.label}</span>
                                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                                    </a>
                                  ) : (
                                    <Link
                                      key={child.label}
                                      href={child.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="block py-1 text-sm text-gray-600 hover:text-[#BF5700]"
                                    >
                                      {child.label}
                                    </Link>
                                  )
                                )}
                              </div>
                            </div>
                          );
                        }

                        return subItem.isExternal ? (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-1.5 text-sm text-gray-600 hover:text-[#BF5700]"
                          >
                            <span>{subItem.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                          </a>
                        ) : (
                          <Link
                            key={subItem.label}
                            href={subItem.href!}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1.5 text-sm text-gray-600 hover:text-[#BF5700]"
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  </details>
                ) : (
                  <Link
                    href={group.href || "/"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-semibold text-gray-800 hover:text-[#BF5700]"
                  >
                    {group.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 mt-6 border-t border-gray-200">
            <Link
              href="/frontend/apply"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#BF5700] text-white font-bold rounded-xl shadow"
            >
              <span>Apply Online Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-gray-500 mt-4">
              Campuses: Shantinagar & Aftabnagar, Dhaka
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
