import { outreach } from '../data/siteData'

export default function OutreachSection() {
  const blocks = [
    { title: 'Extension & Knowledge Transfer', items: outreach.extensionKnowledgeTransfer },
    { title: 'Teaching & Mentoring', items: outreach.teachingMentoring },
    { title: 'Public Engagement', items: outreach.publicEngagement },
  ]

  return (
    <section id="outreach" className="section-shell">
      <div className="section-heading-wrap">
        <p className="section-label">Outreach</p>
        <h2 className="section-title">Extension, Teaching, and Engagement</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {blocks.map((block) => (
          <article key={block.title} className="quiet-card h-full">
            <h3 className="font-heading text-xl leading-[1.2] text-[#1f2933]">{block.title}</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5">
              {block.items.map((item) => (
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
