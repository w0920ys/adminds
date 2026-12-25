import { Command } from 'lucide-react'
import { Link } from 'react-router'
import { sections } from '@/components/layout/nav-config'
import { PageviewCounter } from '@/components/layout/PageviewCounter'
import { SITE_NAME, SITE_SUBTITLE } from '@/data/site'

const LINKEDIN = 'https://www.linkedin.com/in/yoon-sunwoo-649956204/'
const EMAIL = 'designyoonyoon@gmail.com'

export function SiteFooter() {
  return (
    // main 안에 있어 암묵적 contentinfo 역할을 잃으므로 역할을 명시해 랜드마크로 남긴다
    <footer
      role="contentinfo"
      className="mt-20 flex flex-col gap-8 border-t pt-8 md:mt-24 md:flex-row md:justify-between"
    >
      <div className="flex flex-col gap-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md">
            <Command size={14} strokeWidth={2.4} />
          </span>
          <span className="text-body-2-semibold">{SITE_NAME}</span>
          <span className="text-muted-foreground text-caption-1-regular">{SITE_SUBTITLE}</span>
        </Link>
        <p className="text-muted-foreground text-caption-1-regular">
          © {new Date().getFullYear()} sunwooyoon. All rights reserved.
        </p>
        <PageviewCounter />
      </div>

      <div className="flex gap-12">
        <nav aria-label="섹션 이동" className="flex flex-col gap-2">
          <p className="text-muted-foreground text-caption-1-semibold">MENU</p>
          {sections.map((section) => (
            <Link
              key={section.id}
              to={section.to}
              className="text-muted-foreground hover:text-foreground text-caption-1-regular"
            >
              {section.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="연락처" className="flex flex-col gap-2">
          <p className="text-muted-foreground text-caption-1-semibold">CONTACT</p>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground text-caption-1-regular"
          >
            LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`} className="text-muted-foreground hover:text-foreground text-caption-1-regular">
            {EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  )
}
