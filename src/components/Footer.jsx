import { personal } from '../data/siteData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#d5dccb] bg-white">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-heading text-lg text-[#1f2933]">{personal.name}</p>
          <p className="text-sm text-[#52606d]">{personal.title}</p>
          <p className="text-sm text-[#52606d]">{personal.affiliation}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-3 text-sm text-[#52606d]">
          <a href="#home" className="hover:text-[#2f5d50]">
            Home
          </a>
          <a href="#research" className="hover:text-[#2f5d50]">
            Research
          </a>
          <a href="#publications" className="hover:text-[#2f5d50]">
            Publications
          </a>
          <a href="#contact" className="hover:text-[#2f5d50]">
            Contact
          </a>
        </nav>

        <p className="text-sm text-[#52606d]">© {year} {personal.name}</p>
      </div>
    </footer>
  )
}
