import { useEffect, useState } from 'react'
import { ArrowUpRight, GitBranch, RefreshCw } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { projects, site } from '../../config/site'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'

interface PublicRepo {
  id: number | string
  name: string
  html_url: string
  description: string | null
  language: string | null
  fork: boolean
}

const profileUrl = `https://github.com/${site.githubUsername}`
const knownProjectRepos: PublicRepo[] = projects.flatMap((project) =>
  project.links
    .filter((link) => link.url.startsWith('https://github.com/'))
    .map((link) => ({
      id: link.url,
      name: link.url.split('/').filter(Boolean).at(-1) ?? project.title,
      html_url: link.url,
      description: project.summary,
      language: null,
      fork: false,
    })),
)

export function GitHubShowcase() {
  const [repos, setRepos] = useState<PublicRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${site.githubUsername}/repos?sort=updated&per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal },
        )
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        const data = (await response.json()) as PublicRepo[]
        const publicRepos = data.filter((repo) => !repo.fork).slice(0, 6)
        setRepos(publicRepos)
      } catch {
        if (!controller.signal.aborted) {
          setFailed(true)
          setRepos(knownProjectRepos)
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadRepos()
    return () => controller.abort()
  }, [])

  return (
    <section id="github" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="GitHub"
          title="Where Ideas Become Code."
          description="A live window into public repositories, descriptions, languages and update dates."
        />

        <Reveal variant="fade" className="mt-10">
          <PremiumGlassBanner className="overflow-hidden" surfaceClassName="p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.12] bg-white/[0.04]">
                  <SocialIcon id="github" className="h-6 w-6 text-pearl" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-pearl">
                    {site.githubUsername}
                  </p>
                  <p className="text-xs text-platinum/50">Public repository dashboard</p>
                </div>
              </div>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ice/25 bg-ice/[0.08] px-4 text-xs font-medium text-ice transition-colors hover:bg-ice/[0.14]"
              >
                Explore My GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-platinum/40">
              {loading ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-ice" />
                  Fetching public repositories
                </>
              ) : failed ? (
                'Live API unavailable · known project links shown'
              ) : (
                'Public repositories'
              )}
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {repos.map((repo, index) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="group min-w-0 rounded-2xl border border-white/[0.08] bg-black/[0.13] p-4 transition-colors hover:border-ice/25 hover:bg-white/[0.035]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <GitBranch className="h-4 w-4 shrink-0 text-ice/80" />
                      <span className="truncate font-display text-sm font-medium text-pearl">
                        {repo.name}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-platinum/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice" />
                  </div>
                  <p className="mt-3 min-h-10 text-xs leading-relaxed text-platinum/60">
                    {repo.description || 'No public description provided by the repository.'}
                  </p>
                  {repo.language && (
                    <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[9px] uppercase tracking-wider text-platinum/40">
                      {repo.language}
                    </div>
                  )}
                </motion.a>
              ))}
              {!loading && repos.length === 0 && (
                <p className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 text-sm leading-relaxed text-platinum/60 md:col-span-2 xl:col-span-3">
                  No public repositories are available to feature yet. The GitHub profile link above
                  remains the best place to see current work.
                </p>
              )}
            </div>
            <p className="mt-5 text-[11px] leading-relaxed text-platinum/35">
              Repository names, descriptions and languages are retrieved from GitHub’s public API.
              When the API is unavailable, linked project records from this portfolio are shown instead.
            </p>
          </PremiumGlassBanner>
        </Reveal>
      </div>
    </section>
  )
}
