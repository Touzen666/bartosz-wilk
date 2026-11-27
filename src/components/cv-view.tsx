import Image from "next/image";
import Link from "next/link";
import type { CvContent } from "@/content";
import { profile, workSites, type Locale } from "@/lib/site";
import { AiLogo, Icon, type IconName } from "./icons";

const sections = [
  ["top", "profile"],
  ["skills", "skills"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["education", "education"],
] as const;

const groupIcons: IconName[] = ["code", "check", "cpu"];
const aiIcons: IconName[] = ["spark", "layers", "message", "check", "code", "cpu"];

export function CvView({ locale, content }: { locale: Locale; content: CvContent }) {
  return (
    <>
      <a href="#top" className="skip-link">
        {content.ui.skip}
      </a>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-night/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-8">
          <a href="#top" className="inline-flex items-center gap-2 font-display text-xl tracking-tight text-paper">
            <Icon name="cube" className="size-4 text-ember-bright" />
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

      <section id="top" tabIndex={-1} className="hero-scene">
        <div className="hero-copy">
          <p className="font-mono text-[0.72rem] tracking-[0.22em] text-ember-bright uppercase">
            {content.kicker}
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.6rem,7vw,6.6rem)] leading-[0.88] font-medium tracking-[-0.045em]">
            <span className="block">Bartosz</span>
            <span className="block italic font-normal">Wilk</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-mist">{content.summary}</p>
          <ContactLinks label={content.ui.contact} />
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {content.highlights.map((item) => (
              <div key={item.label}>
                <dt className="font-display text-3xl tracking-tight text-paper">{item.value}</dt>
                <dd className="mt-1 font-mono text-[0.68rem] tracking-[0.12em] text-mist uppercase">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="hero-portrait">
          <Image
            src={profile.portrait}
            alt={content.meta.portraitAlt}
            fill
            priority
            sizes="(min-width: 900px) 42vw, 100vw"
            className="object-cover object-[center_12%]"
          />
          <figcaption>{content.degree}</figcaption>
        </figure>
      </section>

      <section id="sites" className="bg-night text-paper">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-16 md:grid-cols-2 md:px-8">
          {content.sites.map((site, index) => {
                return (
                  <a
                    key={site.id}
                    href={workSites[site.id].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={index === 0 ? "site-card" : "site-card site-card-alt"}
                  >
                    <span className="icon-chip icon-chip-light">
                      <Icon name={site.id === "zw" ? "building" : "layers"} />
                    </span>
                    <span className="relative z-10">
                      <span className="block font-display text-3xl tracking-tight">{site.name}</span>
                      {site.host ? (
                        <span className="mt-2 block font-mono text-xs text-ember-bright">{site.host}</span>
                      ) : null}
                      <span className="mt-4 block max-w-md leading-7 text-mist">{site.description}</span>
                    </span>
                <span className="relative z-10 inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
                  {content.ui.openSite}
                  <Icon name="arrow" className="size-4" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <main className="paper-main text-ink">
        <section id="skills" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionIndex index="01" title={content.ui.skills} icon="code" />
          <div className="grid gap-5 md:grid-cols-3">
            {content.skillGroups.map((group, index) => (
              <article key={group.title} className="info-card h-full">
                <header className="info-card-head">
                  <span className="icon-badge">
                    <Icon name={groupIcons[index] ?? "code"} />
                  </span>
                  <h3 className="font-display text-2xl leading-tight tracking-tight">{group.title}</h3>
                </header>
                <ul className="tag-row">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="ai-title" className="px-5 pb-4 md:px-8">
          <div className="ai-panel mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:px-10 md:py-14">
            <div>
              <ul className="ai-tools">
                {content.ai.tools.map((tool) => (
                  <li key={tool} className="ai-tool">
                    <AiLogo name={tool} />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-mono text-[0.72rem] tracking-[0.16em] text-ember-bright uppercase">
                {content.ai.kicker}
              </p>
              <h2 id="ai-title" className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
                {content.ai.title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-mist">{content.ai.lead}</p>
            </div>
            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {content.ai.points.map((point, index) => (
                <li key={point.title} className="ai-point">
                  <Icon name={aiIcons[index] ?? "spark"} className="size-5 text-ember-bright" />
                  <h3 className="mt-4 font-display text-2xl tracking-tight">{point.title}</h3>
                  <p className="mt-2 leading-7 text-mist">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionIndex index="02" title={content.ui.experience} icon="building" />
          <div className="grid gap-5 lg:grid-cols-2">
            {content.jobs.map((job) => (
              <article
                key={`${job.period}-${job.role}`}
                className={job.points.length > 5 ? "info-card h-full lg:col-span-2" : "info-card h-full"}
              >
                <header className="info-card-head">
                  <span className="icon-badge">
                    <Icon name="building" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.55rem] leading-tight tracking-tight">{job.role}</h3>
                    <p className="mt-1 text-[1.05rem]">
                      <CompanyName name={job.company} siteId={job.siteId} />
                      {job.company ? <span className="text-muted"> · </span> : null}
                      <span className="text-muted">{job.location}</span>
                    </p>
                  </div>
                </header>
                <ul className="tag-row">
                  <li className="tag tag-strong">{job.period}</li>
                  <li className="tag">{job.duration}</li>
                  {job.contract ? <li className="tag">{job.contract}</li> : null}
                  {job.current ? (
                    <li>
                      <CurrentMark label={content.ui.current} inline />
                    </li>
                  ) : null}
                </ul>
                <ul className="tag-row">
                  {job.stack.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
                <PointList points={job.points} />
              </article>
            ))}
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-8 md:px-8">
          <SectionIndex index="03" title={content.ui.projects} icon="layers" />
          <ol className="grid gap-5 lg:grid-cols-2">
            {content.projects.map((project, index) => (
              <li key={project.title} className={project.accent ? "h-full lg:col-span-2" : "h-full"}>
                <article className={project.accent ? "info-card info-card-accent h-full" : "info-card h-full"}>
                  <div className="info-card-band">
                    <p className={project.accent ? "font-mono text-[0.72rem] tracking-[0.14em] text-ember-bright uppercase" : "font-mono text-[0.72rem] tracking-[0.14em] text-ember uppercase"}>
                      {String(index + 1).padStart(2, "0")} · {project.kicker}
                    </p>
                    {project.current ? (
                      <CurrentMark label={content.ui.current} tone={project.accent ? "paper" : "ink"} inline />
                    ) : null}
                  </div>
                  <h3 className="max-w-3xl font-display text-[1.7rem] leading-tight tracking-tight">{project.title}</h3>
                  <ul className="tag-row">
                    <li className={project.accent ? "tag tag-on-dark" : "tag tag-strong"}>{project.period}</li>
                    <li className={project.accent ? "tag tag-on-dark" : "tag"}>{project.duration}</li>
                  </ul>
                  <PointList points={project.points} tone={project.accent ? "paper" : "ink"} />
                  <ul className="tag-row mt-auto">
                    {project.technologies.map((item) => (
                      <li key={item} className={project.accent ? "tag tag-on-dark" : "tag"}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" tabIndex={-1} className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-28">
          <SectionIndex index="04" title={content.ui.education} icon="graduation" />
          <div className="grid gap-12 border-t border-line pt-8 md:grid-cols-2">
            <article>
              <p className="inline-flex items-center gap-2 font-mono text-sm">
                <Icon name="graduation" className="size-4 text-ember" />
                {content.education.period}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight tracking-tight">
                {content.education.title}
              </h3>
              <p className="mt-3 text-lg text-muted">{content.education.school}</p>
            </article>
            <article>
              <h3 className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] text-ember uppercase">
                <Icon name="message" className="size-4" />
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

      <footer className="footer-scene border-t border-white/10">
        <div className="footer-atmosphere" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-display text-4xl tracking-tight md:text-6xl">Bartosz Wilk</p>
              <p className="mt-2 text-mist">{content.degree}</p>
            </div>
            <ContactLinks label={content.ui.contact} compact />
          </div>
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-8">
            {content.sites.map((site) => (
              <li key={site.id}>
                <a className="contact-link" href={workSites[site.id].url} target="_blank" rel="noopener noreferrer">
                  <Icon name="arrow" className="size-4" />
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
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

function SectionIndex({ index, title, icon }: { index: string; title: string; icon: IconName }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-ember">{index}</span>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">{title}</h2>
      </div>
      <span className="icon-chip">
        <Icon name={icon} />
      </span>
    </div>
  );
}

function CurrentMark({
  label,
  tone = "ink",
  inline = false,
}: {
  label: string;
  tone?: "ink" | "paper";
  inline?: boolean;
}) {
  const color = tone === "paper" ? "text-ember-bright" : "text-ember";
  const dot = tone === "paper" ? "bg-ember-bright" : "bg-ember";
  return (
    <p className={`${inline ? "" : "mt-3"} inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] uppercase ${color}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${dot}`} />
      {label}
    </p>
  );
}

function CompanyName({ name, siteId }: { name?: string; siteId?: CvContent["jobs"][number]["siteId"] }) {
  if (!name) return null;
  if (!siteId) return <span className="italic">{name}</span>;
  return (
    <a className="company-link" href={workSites[siteId].url} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  );
}

function PointList({ points, tone = "ink" }: { points: string[]; tone?: "ink" | "paper" }) {
  const color = tone === "paper" ? "text-ember-bright" : "text-ember";
  return (
    <ul className="check-list">
      {points.map((point) => (
        <li key={point}>
          <Icon name="check" className={`mt-1 size-4 ${color}`} />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactLinks({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <address className={compact ? "not-italic" : "mt-8 not-italic"}>
      <ul aria-label={label} className="flex flex-col gap-2 font-mono text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
        <li>
          <a className="contact-link" href={profile.phoneHref}>
            <Icon name="phone" className="size-4" />
            {profile.phoneDisplay}
          </a>
        </li>
        <li>
          <span className="contact-link">
            <Icon name="pin" className="size-4" />
            {profile.location}
          </span>
        </li>
        <li>
          <a className="contact-link" href={`mailto:${profile.email}`}>
            <Icon name="mail" className="size-4" />
            {profile.email}
          </a>
        </li>
        <li>
          <a className="contact-link" href={profile.linkedin} rel="me noopener noreferrer" target="_blank">
            <Icon name="linkedin" className="size-4" />
            {profile.linkedinDisplay}
          </a>
        </li>
      </ul>
    </address>
  );
}
