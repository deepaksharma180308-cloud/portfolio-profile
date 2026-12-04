import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle dark navy, blue & violet ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[420px] max-w-5xl rounded-full bg-gradient-to-tr from-blue-600/15 via-violet-600/10 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>Portfolio</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-50 text-balance">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-lg sm:text-2xl font-semibold text-blue-300 text-balance">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              Undergraduate B.Tech student in Artificial Intelligence and Machine
              Learning based in Bengaluru. Focused on building dependable software,
              strengthening algorithmic problem-solving, and exploring applied AI
              systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact via Email</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#0D152B] px-5 py-3 text-sm font-medium text-slate-100 hover:border-blue-500/60 hover:bg-[#111C38] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#0D152B] px-5 py-3 text-sm font-medium text-slate-100 hover:border-violet-500/60 hover:bg-[#111C38] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Professional Developer Avatar */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[380px] lg:max-w-none aspect-square overflow-hidden rounded-2xl border border-blue-500/25 bg-[#0B132B]">
              {!avatarFailed ? (
                <img
                  src={PROFILE.avatarSrc}
                  alt="Professional developer avatar illustration for Deepak Sharma"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B132B] via-[#111E42] to-[#1A143B] p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                    <Code2 className="h-10 w-10" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-xl font-semibold text-slate-100">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Software &amp; AIML Developer
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width summary row below hero split */}
        <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-3 sm:gap-8">
          <div>
            <dt className="text-xs font-medium text-slate-400">Academic Track</dt>
            <dd className="mt-1.5 font-display text-base font-semibold text-slate-100">
              B.Tech in AI &amp; Machine Learning
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-400">Primary Direction</dt>
            <dd className="mt-1.5 font-display text-base font-semibold text-slate-100">
              Software Development
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-400">Location</dt>
            <dd className="mt-1.5 font-display text-base font-semibold text-slate-100">
              {PROFILE.location}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
