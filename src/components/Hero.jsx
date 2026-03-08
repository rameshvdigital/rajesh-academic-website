import profileImage from '../assets/rajesh-profile.jpeg'
import { personal } from '../data/siteData'

const emailHref = `mailto:${personal.email}?subject=${encodeURIComponent('CV Request – Rajesh Vavilapalli')}`
const heroProfiles = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=6zaPc1cAAAAJ&hl=en',
  },
  { label: 'ORCID', href: 'https://orcid.org/0000-0002-3614-2778' },
  { label: 'ResearchGate', href: 'http://researchgate.net/profile/Rajesh-Vavilapalli' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rajeshvavilapalli/' },
]

export default function Hero() {
  return (
    <section id="home" className="mx-auto w-full max-w-[1200px] px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#52606d]">Home</p>
          <h1 className="font-heading text-[2.3rem] leading-[1.1] text-[#1f2933] md:text-[3.5rem]">{personal.name}</h1>
          <p className="mt-4 text-xl text-[#2f5d50] md:text-2xl">{personal.title}</p>
          <p className="mt-2 text-lg text-[#52606d]">{personal.affiliation}</p>
          <p className="mt-6 max-w-2xl text-[1.08rem] leading-[1.75] text-[#1f2933]">{personal.tagline}</p>
          <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.75] text-[#52606d]">{personal.credibility}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#research"
              className="rounded-lg bg-[#2f5d50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#284e44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
            >
              View Research
            </a>
            <a
              href={emailHref}
              className="rounded-lg border border-[#2f5d50] bg-white px-5 py-3 text-sm font-semibold text-[#2f5d50] transition hover:bg-[#f2f5ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
            >
              Request CV
            </a>
          </div>

          <p className="mt-5 text-sm text-[#52606d]">
            {heroProfiles.map((profile, index) => (
              <span key={profile.label}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 transition hover:text-[#2f5d50] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
                >
                  {profile.label}
                </a>
                {index < heroProfiles.length - 1 && <span aria-hidden="true"> · </span>}
              </span>
            ))}
          </p>
        </div>

        <div>
          <img
            src={profileImage}
            alt="Portrait of Rajesh Vavilapalli"
            className="h-auto w-full rounded-2xl border border-[#d8ddcf] shadow-[0_10px_30px_rgba(47,93,80,0.12)]"
          />
        </div>
      </div>
    </section>
  )
}
