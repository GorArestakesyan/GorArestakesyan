import { createContext, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import { personalInfo, projects } from "../data/cvData";
import type { Project } from "../types";
import { trackClick } from "../analytics";
import { ExternalIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

function ProjectLinks({ links }: { links: NonNullable<Project["links"]> }) {
  return (
    <ul className="project-links">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("project_link", "projects")}
          >
            {l.label}
            <ExternalIcon className="icon" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const shotUrls = import.meta.glob<string>("../assets/projects/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});
const shotUrl = (name: string) => shotUrls[`../assets/projects/${name}.webp`];

type Shot = { src: string; alt: string; kind: "phone" | "web" };
const OpenShot = createContext<(shot: Shot) => void>(() => {});

/** Full-size view of one screenshot. Closes on Esc, backdrop click or the button. */
function ShotViewer({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (shot && !d.open) d.showModal();
    if (!shot && d.open) d.close();
  }, [shot]);
  return (
    <dialog
      ref={ref}
      className={`shot-viewer shot-viewer-${shot?.kind ?? "phone"}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {shot && <img src={shot.src} alt={shot.alt} />}
      <button type="button" className="shot-viewer-close" onClick={onClose} aria-label="Close screenshot">
        ×
      </button>
    </dialog>
  );
}

function ProjectShots({ p }: { p: Project }) {
  const open = useContext(OpenShot);
  if (!p.shots?.length) return null;
  const kind = p.shotKind ?? "phone";
  return (
    <ul className={`project-shots project-shots-${kind}`} aria-label={`${p.title} screenshots`}>
      {p.shots.map((name, i) => {
        const shot: Shot = { src: shotUrl(name), alt: `${p.title} screenshot ${i + 1}`, kind };
        return (
          <li key={name}>
            <button type="button" className="shot" onClick={() => open(shot)} aria-label={`Enlarge ${shot.alt}`}>
              {kind === "web" && (
                <span className="shot-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
              <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Featured cards: up to three phone screens overlapping on a tinted panel. */
function ProjectShowcase({ p }: { p: Project }) {
  const open = useContext(OpenShot);
  const names = (p.shots ?? []).slice(0, 3);
  if (!names.length) return null;
  // Draw order back to front: left, right, then the first (best) screen in the middle.
  const slots = [
    { name: names[1], pos: "left" },
    { name: names[2], pos: "right" },
    { name: names[0], pos: "center" },
  ].filter((s) => s.name);
  return (
    <div className="project-showcase">
      {slots.map(({ name, pos }) => {
        const i = names.indexOf(name);
        const shot: Shot = { src: shotUrl(name), alt: `${p.title} screenshot ${i + 1}`, kind: "phone" };
        return (
          <button
            key={name}
            type="button"
            className={`showcase-phone showcase-${pos}`}
            onClick={() => open(shot)}
            aria-label={`Enlarge ${shot.alt}`}
          >
            <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
          </button>
        );
      })}
    </div>
  );
}

// Long stacks are cut to this many chips, with a button that shows the rest.
const STACK_PREVIEW = 8;

function ProjectStack({ stack }: { stack: string[] }) {
  const [open, setOpen] = useState(false);
  const hidden = stack.length - STACK_PREVIEW;
  const shown = open || hidden <= 1 ? stack : stack.slice(0, STACK_PREVIEW);
  return (
    <>
      <p className="project-label project-stack-label">Tech stack</p>
      <ul className="chips project-stack" aria-label="Tech stack">
        {shown.map((s) => (
          <li key={s}>{s}</li>
        ))}
        {hidden > 1 && (
          <li className="chip-more">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "Show less" : `+${hidden} more`}
            </button>
          </li>
        )}
      </ul>
    </>
  );
}

function ProjectTitle({ p }: { p: Project }) {
  return p.company ? (
    <>
      <div className="project-top">
        <p className="project-company">{p.company}</p>
        {p.status && <span className="project-status">{p.status}</span>}
      </div>
      <h3 className="project-title">{p.title}</h3>
    </>
  ) : (
    // No company line: the badge shares the title row instead of an empty row above it.
    <div className="project-top project-top-title">
      <h3 className="project-title">{p.title}</h3>
      {p.status && <span className="project-status">{p.status}</span>}
    </div>
  );
}

/** Full-width card: one text column beside a screenshot showcase; sides alternate. */
function FeaturedCard({ p, i }: { p: Project; i: number }) {
  return (
    <article
      className={`card project project-featured${i % 2 ? " project-flip" : ""}`}
      data-reveal
      style={{ "--d": 0 } as CSSProperties}
    >
      <div className="project-body">
        <ProjectTitle p={p} />
        <p className="project-summary">{p.summary}</p>
        {p.role && (
          <p className="project-role">
            <span className="project-label">My role</span>
            {p.role}
          </p>
        )}
        {p.highlights && (
          <ul className="project-highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {p.outcome && <p className="project-outcome">{p.outcome}</p>}
        {p.stack && <ProjectStack stack={p.stack} />}
        {p.links && <ProjectLinks links={p.links} />}
      </div>
      <ProjectShowcase p={p} />
    </article>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  if (p.tier === "featured") return <FeaturedCard p={p} i={i} />;
  return (
    <article
      className={`card project project-${p.tier}`}
      data-reveal
      style={{ "--d": i % 3 } as CSSProperties}
    >
      <ProjectShots p={p} />
      <div className="project-main">
        <ProjectTitle p={p} />
        <p className="project-summary">{p.summary}</p>
        {p.role && (
          <p className="project-role">
            <span className="project-label">My role</span>
            {p.role}
          </p>
        )}
      </div>

      <div className="project-details">
        {p.highlights && (
          <ul className="project-highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {p.outcome && <p className="project-outcome">{p.outcome}</p>}
        {p.links && <ProjectLinks links={p.links} />}
        {p.stack && <ProjectStack stack={p.stack} />}
      </div>
    </article>
  );
}

export default function Projects() {
  const tier = (t: Project["tier"]) => projects.filter((p) => p.tier === t);
  const [shot, setShot] = useState<Shot | null>(null);

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          title="Selected projects"
          lead="Strongest first: apps I built or led that are live in the stores, then web platforms and client work."
        />
        <OpenShot.Provider value={setShot}>
        <div className="projects-layout">
          {tier("featured").map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}

          <div className="projects-main">
            {tier("main").map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i % 2} />
            ))}
          </div>

          <h3 className="projects-subhead">More apps live in the stores</h3>
          <div className="projects-more">
            {tier("more").map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} />
            ))}
          </div>

          <a
            className="card project project-portfolio"
            href={personalInfo.contact.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            onClick={() => trackClick("portfolio", "projects")}
          >
            <span className="project-portfolio-label">Full project portfolio</span>
            <span className="project-portfolio-sub">Screenshots and details for every project on Notion</span>
            <ExternalIcon className="icon project-portfolio-icon" />
          </a>
        </div>
        </OpenShot.Provider>
        <ShotViewer shot={shot} onClose={() => setShot(null)} />
      </div>
    </section>
  );
}
