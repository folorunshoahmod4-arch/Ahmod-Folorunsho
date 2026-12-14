import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CREATOR_PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Brands', href: '#brands' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#08080A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#F5F3EF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
        >
          {CREATOR_PROFILE.fullName}
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A6A39E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F3EF] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#E5A93B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#E5A93B] px-5 text-sm font-semibold text-[#08080A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF]"
          >
            Book a Project
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#F5F3EF] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/8 bg-[#0E0E11] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center text-base font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-[#E5A93B] px-5 text-sm font-semibold text-[#08080A] transition-colors hover:bg-[#F0BC58]"
            >
              Book a Project
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
