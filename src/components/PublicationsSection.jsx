import { useState } from 'react'
import { publications } from '../data/siteData'

const tabs = [
  { label: 'Peer-Reviewed', key: 'peerReviewed' },
  { label: 'Under Review', key: 'underReview' },
  { label: 'Extension', key: 'extension' },
  { label: 'Presentations', key: 'presentations' },
]

export default function PublicationsSection() {
  const [active, setActive] = useState('peerReviewed')

  return (
    <section id="publications" className="section-shell">
      <div className="section-heading-wrap">
        <p className="section-label">Publications</p>
        <h2 className="section-title">Scholarly and Professional Outputs</h2>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Publications categories">
        {tabs.map((tab) => {
          const selected = active === tab.key
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={selected}
              aria-controls={`pub-panel-${tab.key}`}
              id={`pub-tab-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              type="button"
              onClick={() => setActive(tab.key)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] ${
                selected
                  ? 'border-[#2f5d50] bg-[#2f5d50] text-white'
                  : 'border-[#c9d1bf] bg-white text-[#2f5d50] hover:bg-[#eef1e7]'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        id={`pub-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`pub-tab-${active}`}
        className="mt-7 rounded-2xl border border-[#d7dccd] bg-white p-6 shadow-[0_6px_24px_rgba(47,93,80,0.07)] md:p-8"
      >
        <ol className="space-y-5">
          {publications[active].map((item, index) => (
            <li key={item} className="border-l-2 border-[#a3b18a] pl-4">
              <p className="text-[1rem] leading-[1.72] text-[#1f2933]">{item}</p>
              <p className="mt-1 text-sm text-[#52606d]">{index + 1}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
