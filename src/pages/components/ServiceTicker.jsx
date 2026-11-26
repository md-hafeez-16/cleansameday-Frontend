/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

/** Slow ticker of real service names; each one links to its page. Pauses on hover. */
const ServiceTicker = ({ services = [] }) => {
  if (!services.length) return <div className="h-[52px] bg-primary" />;

  return (
    <div className="marquee-pause overflow-hidden border-y border-white/10 bg-primary py-3.5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? "true" : undefined} className="flex shrink-0 items-center">
            {services.map((s) => (
              <li key={`${copy}-${s._id}`} className="flex items-center">
                <Link
                  to={`/${s.slug}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="whitespace-nowrap px-6 text-[15px] font-medium text-white/80 transition-colors hover:text-secondary"
                >
                  {s.name}
                </Link>
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default ServiceTicker;
