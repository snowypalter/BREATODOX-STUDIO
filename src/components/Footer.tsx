import { STUDIO_CONTACT } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#F0EFEA] dark:bg-[#0C0C10] border-t border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] transition-colors">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-display font-bold text-[#121118] dark:text-[#F0EFEA]">
            {STUDIO_CONTACT.brandName}
          </span>
          <p className="mt-1 text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">
            &copy; 2026 {STUDIO_CONTACT.brandName} <span aria-hidden="true">·</span> Crafted by {STUDIO_CONTACT.founder} <span aria-hidden="true">·</span> Worldwide Remote
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
          <a href="#work" className="hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap">
            Work
          </a>
          <a href="#pricing" className="hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap">
            Pricing
          </a>
          <a href="#process" className="hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap">
            Process
          </a>
          <a href="#ethos" className="hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap">
            Ethos
          </a>
          <a href="#faq" className="hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap">
            FAQ
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[#4E4A5C] dark:text-[#C8C3D6]">
          <a
            href={STUDIO_CONTACT.credentialsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors whitespace-nowrap underline underline-offset-4"
          >
            Credentials &amp; Resume
          </a>
          <a
            href={STUDIO_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={STUDIO_CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors whitespace-nowrap"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
