import Link from "next/link";
import type { CvContent } from "@/content";
import { profile, type Locale } from "@/lib/site";

const sections = [
  ["top", "profile"],
  ["skills", "skills"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["education", "education"],
] as const;

export function CvView({ locale, content }: { locale: Locale; content: CvContent }) {
  return (
    <>
      <a href="#top" className="skip-link">
        {content.ui.skip}
      </a>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-night/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-8">
          <a href="#top" className="font-display text-xl tracking-tight text-paper">
            Bartosz Wilk
          </a>
          <nav
            aria-label={content.ui.profile}
            className="order-3 flex w-full flex-wrap gap-x-4 gap-y-1 font-mono text-[0.72rem] tracking-[0.14em] text-mist uppercase md:order-none md:w-auto md:flex-1 md:flex-nowrap"
          >
            {sections.map(([id, key]) => (
              <a key={id} href={`#${id}`} className="py-1 hover:text-paper">
                {content.ui[key]}
              </a>
            ))}
          </nav>
          <div
            className="ml-auto flex items-center gap-3 font-mono text-xs tracking-[0.16em]"
            aria-label={content.ui.language}
          >
            <LocaleLink code="pl" current={locale} />
            <span aria-hidden className="text-white/25">
              /
            </span>
            <LocaleLink code="en" current={locale} />
          </div>
        </div>
      </header>

      <section id="top" tabIndex={-1} className="bg-night text-paper">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-14 md:px-8 md:pt-20 md:pb-16">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-ember-bright uppercase">
            {content.kicker}
          </p>
          <h1 className="mt-5 font-display text-[clamp(4.2rem,11vw,7.4rem)] leading-[0.84] font-medium tracking-[-0.045em]">
            <span className="block">Bartosz</span>
            <span className="block italic font-normal">Wilk</span>
          </h1>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,42rem)_1fr]">
            <p className="text-lg leading-8 text-mist">{content.summary}</p>
            <p className="font-display text-2xl leading-snug text-paper italic lg:text-right">
              {content.degree}
            </p>
          </div>
          <ContactLinks label={content.ui.contact} />
          <dl className="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {content.highlights.map((item) => (
              <div key={item.label} className="border-white/15 py-5 sm:px-5 sm:first:pl-0 lg:border-l lg:first:border-l-0">
                <dt className="font-display text-3xl tracking-tight text-paper">{item.value}</dt>
                <dd className="mt-1 font-mono text-[0.72rem] tracking-[0.12em] text-mist uppercase">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main className="bg-paper text-ink">
        <section id="skills" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionIndex index="01" title={content.ui.skills} />
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
            {content.skillGroups.map((group) => (
              <article key={group.title} className="bg-paper p-6">
                <h3 className="font-mono text-[0.72rem] tracking-[0.14em] text-ember uppercase">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-2 text-[0.98rem] leading-6">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-8 md:px-8">
          <SectionIndex index="02" title={content.ui.experience} />
          <div>
            {content.jobs.map((job) => (
              <article
                key={`${job.period}-${job.role}`}
                className="grid gap-4 border-t border-line py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12"
              >
                <div>
                  <p className="font-mono text-sm text-ink">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.duration}</p>
                  {job.current ? <CurrentMark label={content.ui.current} /> : null}
                </div>
                <div>
                  <h3 className="font-display text-[1.7rem] leading-tight tracking-tight">{job.role}</h3>
                  <p className="mt-2 text-lg">
                    {job.company ? <span className="italic">{job.company}</span> : null}
                    {job.company ? <span className="text-muted"> · </span> : null}
                    <span className="text-muted">{job.location}</span>
                  </p>
                  {job.contract ? (
                    <p className="mt-1 font-mono text-[0.72rem] tracking-[0.12em] text-ember uppercase">
                      {job.contract}
                    </p>
                  ) : null}
                  <p className="mt-3 font-mono text-[0.78rem] leading-5 text-muted">
                    {job.stack.join(" · ")}
                  </p>
                  <PointList points={job.points} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionIndex index="03" title={content.ui.projects} />
          <ol className="grid gap-px border border-line bg-line lg:grid-cols-2">
            {content.projects.map((project, index) => (
              <li key={project.title} className="bg-paper p-6 md:p-8">
                <article>
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[0.72rem] tracking-[0.14em] text-ember uppercase">
                      {String(index + 1).padStart(2, "0")} · {project.kicker}
                    </p>
                    {project.current ? <CurrentMark label={content.ui.current} /> : null}
                  </div>
                  <h3 className="mt-4 font-display text-[1.7rem] leading-tight tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {project.period}
                    <span aria-hidden> · </span>
                    {project.duration}
                  </p>
                  <PointList points={project.points} />
                  <p className="mt-5 font-mono text-[0.78rem] leading-5 text-muted">
                    {project.technologies.join(" · ")}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
          <SectionIndex index="04" title={content.ui.education} />
          <div className="grid gap-12 border-t border-line pt-8 md:grid-cols-2">
            <article>
              <p className="font-mono text-sm">{content.education.period}</p>
              <h3 className="mt-3 font-display text-3xl leading-tight tracking-tight">
                {content.education.title}
              </h3>
              <p className="mt-3 text-lg text-muted">{content.education.school}</p>
            </article>
            <article>
              <h3 className="font-mono text-[0.72rem] tracking-[0.14em] text-ember uppercase">
                {content.ui.languages}
              </h3>
              <ul className="mt-5 space-y-4">
                {content.languages.map((language) => (
                  <li key={language.name}>
                    <p className="font-display text-2xl tracking-tight">{language.name}</p>
                    <p className="text-muted">{language.level}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-night text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-display text-4xl tracking-tight">Bartosz Wilk</p>
              <p className="mt-2 text-mist">{content.degree}</p>
            </div>
            <ContactLinks label={content.ui.contact} className="md:text-right" />
          </div>
          <p className="max-w-xl text-sm leading-6 text-mist">{content.ui.footer}</p>
        </div>
      </footer>
    </>
  );
}

function LocaleLink({ code, current }: { code: Locale; current: Locale }) {
  const active = code === current;
  return (
    <Link
      href={`/${code}`}
      hrefLang={code}
      lang={code}
      aria-current={active ? "page" : undefined}
      className={active ? "text-ember-bright" : "text-mist hover:text-paper"}
    >
      {code.toUpperCase()}
    </Link>
  );
}

function SectionIndex({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-8 flex items-baseline gap-4">
      <span className="font-mono text-sm text-ember">{index}</span>
      <h2 className="font-display text-4xl tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

function CurrentMark({ label }: { label: string }) {
  return (
    <p className="mt-3 inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] text-ember uppercase">
      <span aria-hidden className="size-1.5 rounded-full bg-ember" />
      {label}
    </p>
  );
}

function PointList({ points }: { points: string[] }) {
  return (
    <ul className="mt-5 space-y-3 leading-7">
      {points.map((point) => (
        <li key={point} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
          <span aria-hidden className="mt-3.5 h-px w-4 bg-ember" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactLinks({ label, className = "" }: { label: string; className?: string }) {
  const itemClass = "text-mist hover:text-paper";

  return (
    <ul
      aria-label={label}
      className={`mt-8 flex flex-col gap-2 font-mono text-sm sm:flex-row sm:flex-wrap sm:gap-x-6 ${className}`}
    >
      <li>
        <a className={itemClass} href={profile.phoneHref}>
          {profile.phoneDisplay}
        </a>
      </li>
      <li className={itemClass}>{profile.location}</li>
      <li>
        <a className={itemClass} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </li>
      <li>
        <a className={itemClass} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          {profile.linkedinDisplay}
        </a>
      </li>
    </ul>
  );
}
