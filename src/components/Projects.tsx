import { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2, GitFork, Star } from "lucide-react";
import { PROFILE } from "../data/profile";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          setRepos([]);
          return;
        }
        const data: GitHubRepo[] = await response.json();
        const ownRepos = Array.isArray(data)
          ? data.filter((repo) => !repo.fork).slice(0, 6)
          : [];
        setRepos(ownRepos);
      } catch {
        setRepos([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRepositories();
    return () => controller.abort();
  }, []);

  return (
    <section id="projects" className="border-t border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
              Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Public repositories and software development work published on GitHub.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-700/90 bg-[#0D152B] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-blue-500/60 hover:bg-[#111C38] transition-colors duration-150 whitespace-nowrap shrink-0 sm:self-auto"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </a>
        </div>

        {/* Featured project */}
        <div className="mt-8 rounded-2xl border border-blue-500/30 bg-[#0C1429] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="mb-3 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                Featured Project
              </div>
              <h3 className="font-display text-xl font-semibold text-slate-50">
                SkillSync AI – Intelligent Skill Gap Analyzer
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
                An AI-powered career-preparation platform that analyzes resumes
                against target job descriptions, identifies matched, partially
                matched, and missing skills, and helps users understand where
                to focus their learning.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["React", "TypeScript", "Vite", "Node.js", "Express.js", "Google Gemini", "Supabase", "PostgreSQL"].map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-slate-700 bg-[#111C38] px-3 py-1 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="https://github.com/deepaksharma180308-cloud/SkillSync-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:from-blue-500 hover:to-violet-500"
              >
                Source Code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://skillsync-virid.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0D152B] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-blue-500/60 hover:bg-[#111C38]"
              >
                Live Demo <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                aria-hidden="true"
                className="h-44 rounded-2xl border border-slate-800/80 bg-[#0C1429] p-6 animate-pulse"
              >
                <div className="h-5 w-2/5 rounded bg-slate-800" />
                <div className="mt-4 h-4 w-full rounded bg-slate-800/80" />
                <div className="mt-2 h-4 w-3/4 rounded bg-slate-800/80" />
              </div>
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => {
              const updatedYear = new Date(repo.updated_at).getFullYear();
              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6 hover:border-blue-500/50 hover:bg-[#101A36] transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-slate-100 group-hover:text-blue-300 transition-colors duration-150 break-words">
                        {repo.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-300 transition-colors duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300 line-clamp-3">
                      {repo.description || "Public software repository on GitHub."}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400 tabular-nums">
                    {repo.language && (
                      <>
                        <span>{repo.language}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Updated {updatedYear}</span>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0C1429] p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    GitHub Repositories
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                    Explore my latest code, coursework implementations, and software
                    experiments directly on my GitHub profile at{" "}
                    <span className="font-mono text-blue-300">
                      @{PROFILE.githubUsername}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all duration-150 whitespace-nowrap shrink-0 sm:self-center"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
