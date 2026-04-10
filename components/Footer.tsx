import { contact } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-serif text-3xl">DANY</p>
          <p className="mt-2 text-sm text-muted">Justice begins when someone is willing to stand.</p>
        </div>
        <div className="text-sm text-muted md:text-right">
          <p>{contact.phone}</p>
          <p>{contact.email}</p>
          <p>{contact.office}</p>
        </div>
      </div>
    </footer>
  );
}
