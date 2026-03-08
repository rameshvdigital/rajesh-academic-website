import { honors } from '../data/siteData'

const groups = [
  { title: 'Scholarships & Fellowships', items: honors.scholarshipsFellowships },
  { title: 'Awards', items: honors.awards },
  { title: 'Grants', items: honors.grants },
  { title: 'Leadership & Service', items: honors.leadershipService },
]

export default function HonorsSection() {
  return (
    <section id="honors" className="section-shell">
      <div className="section-heading-wrap">
        <p className="section-label">Honors</p>
        <h2 className="section-title">Recognition, Funding, and Service</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article key={group.title} className="quiet-card">
            <h3 className="font-heading text-xl leading-[1.2] text-[#1f2933]">{group.title}</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {group.items.map((item) => (
                <li key={item} className="text-[0.98rem] leading-[1.7] text-[#52606d]">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
