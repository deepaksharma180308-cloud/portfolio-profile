import { PROFILE } from "../data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm text-slate-400">
          &copy; {currentYear} {PROFILE.name} <span aria-hidden="true">·</span>{" "}
          {PROFILE.location}
        </p>

        <div className="flex items-center gap-6 text-sm text-slate-300">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap"
          >
            Email
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
