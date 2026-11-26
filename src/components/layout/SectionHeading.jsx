/* eslint-disable react/prop-types */
import Reveal from "../motion/Reveal";

/**
 * Section title block. The kicker fades in, the title slides up from behind a
 * mask, then the subtitle follows. Optional `action` sits on the right.
 */
const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
  action,
  className = "",
}) => (
  <Reveal
    className={`mb-10 flex flex-col gap-5 md:mb-14 ${
      center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
    } ${className}`}
  >
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className={`kicker mb-3 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-secondary" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`h-section ${light ? "!text-white" : ""}`}>
        <span className="mask-line">
          <span style={{ "--reveal-delay": "80ms" }}>{title}</span>
        </span>
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base md:text-[17px] ${light ? "text-white/70" : "text-slate-600"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
    {action ? <div className="shrink-0">{action}</div> : null}
  </Reveal>
);

export default SectionHeading;
