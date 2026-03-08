import { research } from '../data/siteData'

export default function ResearchSection() {
  return (
    <section id="research" className="section-shell">
      <div className="section-heading-wrap">
        <p className="section-label">Research</p>
        <h2 className="section-title">Current and Prior Research Programs</h2>
      </div>

      <div className="rounded-2xl border border-[#d5dccb] bg-[#eef3e7] p-6 md:p-8">
        <h3 className="font-heading text-2xl leading-[1.15] text-[#1f2933]">Current Ph.D. Research</h3>
        <p className="mt-4 max-w-4xl text-[1.05rem] leading-[1.75] text-[#1f2933]">{research.currentFocus}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {research.currentProjects.map((project) => (
            <article
              key={project.title}
              className="rounded-xl border border-[#d7decd] bg-white p-5 shadow-[0_6px_22px_rgba(47,93,80,0.08)]"
            >
              <h4 className="font-heading text-xl leading-[1.2] text-[#1f2933]">{project.title}</h4>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#52606d]">{project.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-heading text-2xl leading-[1.2] text-[#1f2933]">Previous Research</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {research.previousResearch.map((item) => (
            <article key={item.title} className="quiet-card">
              <h4 className="font-heading text-xl leading-[1.2] text-[#1f2933]">{item.title}</h4>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#52606d]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
