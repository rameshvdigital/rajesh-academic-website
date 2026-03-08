import { Mail, School } from 'lucide-react'
import { personal } from '../data/siteData'

const emailHref = `mailto:${personal.email}?subject=${encodeURIComponent('CV Request – Rajesh Vavilapalli')}`
const professionalProfiles = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=6zaPc1cAAAAJ&hl=en',
  },
  { label: 'ORCID', href: 'https://orcid.org/0000-0002-3614-2778' },
  { label: 'ResearchGate', href: 'http://researchgate.net/profile/Rajesh-Vavilapalli' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rajeshvavilapalli/' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/rajesh-uga.bsky.social' },
  { label: 'X', href: 'https://x.com/rajesh_ento' },
]

export default function ContactSection() {
  return (
    <section id="contact" className="section-shell pb-20">
      <div className="section-heading-wrap">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Academic and Professional Inquiries</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article id="cv" className="quiet-card">
          <h3 className="font-heading text-2xl leading-[1.2] text-[#1f2933]">CV</h3>
          <p className="mt-3 text-[1rem] leading-[1.7] text-[#52606d]">{personal.cvRequestText}</p>
          <a
            href={emailHref}
            className="mt-5 inline-block rounded-lg bg-[#2f5d50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#284e44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
          >
            Request CV
          </a>
        </article>

        <article className="quiet-card">
          <h3 className="font-heading text-2xl leading-[1.2] text-[#1f2933]">Contact</h3>
          <div className="mt-4 space-y-3 text-[1rem] text-[#52606d]">
            <p className="flex items-center gap-2">
              <Mail size={18} className="text-[#2f5d50]" aria-hidden="true" />
              <a href={`mailto:${personal.email}`} className="underline-offset-2 hover:underline">
                {personal.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <School size={18} className="text-[#2f5d50]" aria-hidden="true" />
              University of Georgia, Griffin Campus
            </p>
          </div>

          <div className="mt-6">
            <h4 className="font-heading text-lg leading-[1.2] text-[#1f2933]">Professional Profiles</h4>
            <p className="mt-3 text-sm text-[#52606d]">
              {professionalProfiles.map((profile, index) => (
                <span key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 transition hover:text-[#2f5d50] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
                  >
                    {profile.label}
                  </a>
                  {index < professionalProfiles.length - 1 && <span aria-hidden="true"> · </span>}
                </span>
              ))}
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
