import { navLinks } from "@/data/siteContent";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="focus-ring text-lg font-semibold tracking-wide">
          DANY
          <span className="ml-2 text-sm text-gold">Advocacy</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm text-muted transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="focus-ring rounded-full border border-gold px-4 py-2 text-xs font-medium text-gold transition hover:bg-gold hover:text-black"
          >
            Book Consultation
          </a>
        </div>
      </nav>
    </header>
  );
}
