/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import ServiceImage from "./ServiceImage";
import { getImageUrl } from "../utils/imageAlt";

const categoryLabel = (category = "") => {
  const c = category.toUpperCase();
  if (c.includes("DEEP")) return "Deep cleaning";
  if (c.includes("CLEAN")) return "Regular cleaning";
  return "";
};

/**
 * Service card. On hover the card lifts, the photo zooms, a navy wash with
 * "View details" slides up, and the arrow button turns to face forward.
 * Renders as a real <Link> when `to` is given (crawlable).
 */
const ServiceCard = ({ service, onClick, to, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(getImageUrl(service.imgUrl?.[0])) && !imgFailed;
  const label = categoryLabel(service.category);

  const body = (
    <>
      <div className={`relative w-full overflow-hidden bg-[#ECECF6] ${compact ? "aspect-[4/3]" : "aspect-[16/11]"}`}>
        {hasImage ? (
          <ServiceImage
            image={service.imgUrl?.[0]}
            fallbackAlt={service.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg font-bold text-primary">
              {service.name?.charAt(0)}
            </span>
            <span className="text-sm font-semibold text-primary/70">{service.name}</span>
          </div>
        )}

        {/* hover wash */}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/90 via-primary/40 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="translate-y-3 text-sm font-semibold text-white transition-transform duration-500 group-hover:translate-y-0">
            View details
          </span>
        </div>

        {label ? (
          <span className="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-primary">
            {label}
          </span>
        ) : null}
        <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-secondary group-hover:text-ink">
          <FiArrowUpRight />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
          {service.name}
        </h3>
        {service.description ? (
          <p className="mb-5 mt-2 line-clamp-2 text-sm text-slate-500">{service.description}</p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          {service.price ? (
            <p className="text-sm text-slate-500">
              <span className="text-lg font-bold text-ink">AED {service.price}</span>
            </p>
          ) : (
            <span />
          )}
          {service.duration ? (
            <p className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-slate-600">
              <FiClock /> {service.duration}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );

  const classes =
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-[0_24px_48px_-20px_rgba(47,45,120,0.35)]";

  if (to) {
    return (
      <Link to={to} onClick={() => window.scrollTo({ top: 0 })} className={classes}>
        {body}
      </Link>
    );
  }

  return (
    <article className={`${classes} cursor-pointer`} onClick={onClick}>
      {body}
    </article>
  );
};

export default ServiceCard;
