import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="border-t border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Contact
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Feel free to reach out directly via email or connect through LinkedIn
            and GitHub for software development opportunities and technical
            collaboration.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Email Card with clickable mailto: link and real copy button */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-slate-100">
                Email
              </h3>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 inline-block break-all text-sm font-medium text-blue-300 hover:text-blue-200 underline underline-offset-4 transition-colors duration-150"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap"
              >
                <span>Send Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#080E20] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-500/50 hover:text-white transition-colors duration-150 whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6 hover:border-violet-500/50 hover:bg-[#101A36] transition-colors duration-150"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-violet-300 transition-colors duration-150"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-slate-100 group-hover:text-white">
                LinkedIn
              </h3>
              <p className="mt-2 break-all text-sm text-slate-300">
                {PROFILE.linkedinHandle}
              </p>
            </div>
            <span className="mt-5 text-xs font-semibold text-violet-300 group-hover:text-violet-200">
              Connect on LinkedIn
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6 hover:border-blue-500/50 hover:bg-[#101A36] transition-colors duration-150"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-blue-300 transition-colors duration-150"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-slate-100 group-hover:text-white">
                GitHub
              </h3>
              <p className="mt-2 break-all text-sm text-slate-300">
                github.com/{PROFILE.githubUsername}
              </p>
            </div>
            <span className="mt-5 text-xs font-semibold text-blue-300 group-hover:text-blue-200">
              View Repositories
            </span>
          </a>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
          <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </section>
  );
}
