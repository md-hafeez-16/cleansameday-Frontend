/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import defaultImage from "../../assets_optimized/images/servicebg.webp";

/**
 * Inner-page header: navy band with breadcrumb, the page's <h1> and intro on
 * the left; a photo that settles in from a slight zoom on the right, set on an
 * angled edge. Props stay compatible (title, breadcrumb, image, children).
 */
const PageHero = ({ title, breadcrumb, image = defaultImage, subtitle, children }) => (
  <header className="relative overflow-hidden bg-primary text-white">
    {/* Photo panel (desktop) */}
    <div
      className="absolute inset-y-0 right-0 hidden w-[42%] lg:block"
      style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="animate-zoom-out h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/25" />
    </div>

    <div className="container-x relative py-14 md:py-20">
      <div className="max-w-2xl lg:max-w-[52%]">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="animate-hero-in mb-5 flex flex-wrap items-center gap-1.5 text-sm text-white/60"
          >
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <FiChevronRight className="text-white/40" />
            {breadcrumb.href ? (
              <Link to={breadcrumb.href} className="transition-colors hover:text-white">
                {breadcrumb.label}
              </Link>
            ) : (
              <span className="text-secondary">{breadcrumb.label}</span>
            )}
          </nav>
        )}

        <h1
          className="animate-hero-in text-[34px] font-bold leading-[1.12] !text-white md:text-[48px]"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="animate-hero-in mt-5 max-w-xl text-base text-white/75 md:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </div>

    <div className="absolute bottom-0 left-0 h-1 w-24 bg-secondary md:w-40" aria-hidden="true" />
  </header>
);

export default PageHero;
