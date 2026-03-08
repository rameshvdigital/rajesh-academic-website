import { useId, useState } from 'react'
import { about } from '../data/siteData'

const tabs = ['Bio', 'Education', 'Interests & Methods']

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('Bio')
  const tabListId = useId()

  return (
    <section id="about" className="section-shell">
      <div className="section-heading-wrap">
        <p className="section-label">About</p>
        <h2 className="section-title">Academic Background</h2>
      </div>

      <div role="tablist" aria-label="About section tabs" className="flex flex-wrap gap-2" id={tabListId}>
        {tabs.map((tab) => {
          const selected = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`about-panel-${tab}`}
              id={`about-tab-${tab}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] ${
                selected
                  ? 'border-[#2f5d50] bg-[#2f5d50] text-white'
                  : 'border-[#c9d1bf] bg-white text-[#2f5d50] hover:bg-[#eef1e7]'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </div>

      <div className="mt-7 rounded-2xl border border-[#d7dccd] bg-white p-6 shadow-[0_6px_24px_rgba(47,93,80,0.07)] md:p-8">
        {activeTab === 'Bio' && (
          <div id="about-panel-Bio" role="tabpanel" aria-labelledby="about-tab-Bio" className="space-y-4">
            {about.bio.map((paragraph) => (
              <p key={paragraph} className="text-[1.03rem] leading-[1.75] text-[#1f2933]">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {activeTab === 'Education' && (
          <div
            id="about-panel-Education"
            role="tabpanel"
            aria-labelledby="about-tab-Education"
            className="space-y-4"
          >
            {about.education.map((item) => (
              <article key={item.degree} className="rounded-xl border border-[#d9dece] bg-[#f8f6f0] p-5">
                <h3 className="font-heading text-xl leading-[1.2] text-[#1f2933]">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-[#2f5d50]">{item.institution}</p>
                <p className="mt-1 text-sm text-[#52606d]">{item.period}</p>
                <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#1f2933]">{item.details}</p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'Interests & Methods' && (
          <div
            id="about-panel-Interests & Methods"
            role="tabpanel"
            aria-labelledby="about-tab-Interests & Methods"
          >
            <div className="flex flex-wrap gap-2">
              {about.interestsMethods.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#c8d1bc] bg-[#f3f5ee] px-3 py-1.5 text-sm text-[#2f5d50]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
