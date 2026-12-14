import { CREATOR_PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#08080A] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#F5F3EF]">
            {CREATOR_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#787570]">
            © {new Date().getFullYear()} {CREATOR_PROFILE.fullName}. AI Video Creation, Drama Ads &amp; Motion Graphics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#A6A39E]">
          <a href="#work" className="transition-colors hover:text-[#F5F3EF]">
            Work
          </a>
          <a href="#services" className="transition-colors hover:text-[#F5F3EF]">
            Services
          </a>
          <a href="#brands" className="transition-colors hover:text-[#F5F3EF]">
            Brands
          </a>
          <a href="#about" className="transition-colors hover:text-[#F5F3EF]">
            About
          </a>
          <a
            href={CREATOR_PROFILE.contacts.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E5A93B]"
          >
            X
          </a>
          <a
            href={CREATOR_PROFILE.contacts.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E5A93B]"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
