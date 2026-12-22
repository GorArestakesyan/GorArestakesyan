import { Fragment, type CSSProperties } from "react";
import { highlights, personalInfo, stack } from "../data/cvData";
import type { Highlight } from "../types";
import { trackClick } from "../analytics";
import CareerTrace from "./CareerTrace";
import SignalField from "./SignalField";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";
import { useCountUp, useLocalTime } from "../hooks/useMotion";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const { ref, value: shown } = useCountUp<HTMLParagraphElement>(value);
  return (
    <p className="stat-value" ref={ref}>
      {shown.toLocaleString("en-US")}
      <span>{suffix}</span>
    </p>
  );
}

function Stat({ h, i }: { h: Highlight; i: number }) {
  return (
    <div className="card stat" data-reveal style={{ "--d": i } as CSSProperties}>
      {"text" in h ? (
        <p className="stat-value stat-text">{h.text}</p>
      ) : (
        <CountUp value={h.value} suffix={h.suffix} />
      )}
      <p className="stat-label">{h.label}</p>
    </div>
  );
}

export default function Hero() {
  const { name, title, intro, summary, contact, availability, workPreference, cvUrl } = personalInfo;
  const time = useLocalTime("Asia/Yerevan");

  return (
    <header className="hero" id="home">
      <div className="container bento">
        <div className="card intro">
          <SignalField />
          <div className="intro-top">
            <p className="status">
              <span className="pulse" aria-hidden="true" />
              {availability}
            </p>
            <div className="intro-location">
              <p className="intro-location-city">
                <PinIcon className="icon" />
                {personalInfo.location}
                <span className="intro-location-time">{time} local time (GMT+4)</span>
              </p>
              <p className="intro-location-pref">{workPreference}</p>
            </div>
          </div>
          <h1 className="hero-name" aria-label={name}>
            {name.split(" ").map((word, w, words) => {
              const offset = words.slice(0, w).join("").length + w;
              return (
                <Fragment key={word}>
                  <span className="word" aria-hidden="true">
                    {[...word].map((ch, c) => (
                      <span key={c} className="char" style={{ "--c": offset + c } as CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                  {w < words.length - 1 && " "}
                </Fragment>
              );
            })}
          </h1>
          <p className="hero-role">{title}</p>
          <p className="hero-intro">{intro}</p>
          <p className="hero-summary">{summary}</p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={`mailto:${contact.email}`}
              onClick={() => trackClick("email", "hero")}
            >
              <MailIcon className="icon" />
              Get in touch
            </a>
            <a className="btn" href={cvUrl} download onClick={() => trackClick("cv_download", "hero")}>
              <DownloadIcon className="icon" />
              Download CV
            </a>
            <div className="hero-socials">
              <a
                className="btn btn-icon"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon className="icon" />
              </a>
              <a
                className="btn btn-icon"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon className="icon" />
              </a>
            </div>
          </div>
        </div>

        {highlights.map((h, i) => (
          <Stat key={h.label} h={h} i={i} />
        ))}

        <div className="card stack" data-reveal>
          <p className="card-label">Daily stack</p>
          <div className="marquee" aria-label={stack.join(", ")}>
            <ul className="marquee-track" aria-hidden="true">
              {[...stack, ...stack].map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        </div>


        <div className="card trace-card" data-reveal>
          <CareerTrace />
        </div>
      </div>
    </header>
  );
}
