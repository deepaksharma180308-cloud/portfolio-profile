import { GraduationCap } from "lucide-react";
import { PROFILE } from "../data/profile";

export function AboutAndEducation() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
              About
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              I am {PROFILE.name}, a B.Tech Artificial Intelligence and Machine
              Learning student based in {PROFILE.location}. Alongside my coursework
              in machine learning and computational foundations, I am focused on
              developing practical software engineering skills and building clean,
              well-structured projects.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROFILE.focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6"
              >
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
              Education
            </h2>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-50">
                    Bachelor of Technology (B.Tech) in Artificial Intelligence &amp; Machine Learning
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                    <span>Undergraduate Student</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.location}</span>
                  </div>
                  <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
                    Studying core principles of artificial intelligence, machine
                    learning, data structures, and software engineering while
                    applying foundational concepts to software development projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
