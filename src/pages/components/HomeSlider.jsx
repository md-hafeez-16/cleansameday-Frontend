/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheck, FiPhoneCall, FiClock } from "react-icons/fi";
import photoMain from "../../assets_optimized/images/ban3.webp";
import photoSide from "../../assets_optimized/backgroundimages/bg24.webp";
import { CTA_LOCATIONS, phoneLinkProps } from "../../utils/tracking";
import useParallax from "../../components/motion/useParallax";
import CountUp from "../../components/motion/CountUp";

const points = ["Trained & vetted cleaners", "Eco-friendly products", "Same-day slots available"];

/**
 * Home hero: the page's single <h1> (text from the SEO dashboard), a quick
 * booking box, and a bento grid of photos + live figures from the services
 * API. Choosing a service opens the existing booking flow (/bookings/:id).
 */
const HomeSlider = ({ title, services = [] }) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const mainRef = useParallax(-0.06);
  const sideRef = useParallax(0.05);

  const prices = services.map((s) => Number(s.price)).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : null;

  const handleBook = (e) => {
    e.preventDefault();
    const service = services.find((s) => s._id === selected);
    if (service) {
      navigate(`/bookings/${service._id}`, { state: { service: service.name } });
    } else {
      navigate("/navbooking");
    }
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* faint brand tint behind the grid */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[38%] bg-surface lg:block" />

      <div className="container-x relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        {/* Copy */}
        <div>
          <p className="kicker animate-hero-in flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" aria-hidden="true" />
            Home &amp; office cleaning in Dubai
          </p>
          <h1
            className="animate-hero-in mt-5 text-[38px] font-bold leading-[1.06] md:text-[56px]"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          <p
            className="animate-hero-in mt-5 max-w-xl text-base text-slate-600 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Professional and dedicated cleaners. Our cleaners are equipped with the
            right tools and professional attitude to get the job done.
          </p>

          {/* Quick booking */}
          <form
            onSubmit={handleBook}
            className="animate-hero-in mt-8 max-w-xl rounded-2xl border border-line bg-white p-4 shadow-[0_20px_50px_-24px_rgba(47,45,120,0.35)] transition-shadow focus-within:shadow-[0_24px_60px_-20px_rgba(47,45,120,0.45)] md:p-5"
            style={{ animationDelay: "240ms" }}
          >
            <label htmlFor="hero-service" className="form-label">
              What would you like cleaned?
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                id="hero-service"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="form-select flex-1"
              >
                <option value="">Choose a service</option>
                {services.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                    {s.price ? ` — AED ${s.price}` : ""}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary sm:px-6">
                Book now <FiArrowRight className="btn-arrow" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Prefer to talk?{" "}
              <a
                {...phoneLinkProps(CTA_LOCATIONS.HOME_HERO)}
                className="phone-cta inline-flex items-center gap-1 font-semibold text-primary hover:text-secondary"
              >
                <FiPhoneCall /> +971 549 936911
              </a>
            </p>
          </form>

          <ul
            className="animate-hero-in mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600"
            style={{ animationDelay: "320ms" }}
          >
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-green-100 text-green-700">
                  <FiCheck className="text-xs" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Bento grid */}
        <div className="grid h-[460px] grid-cols-2 grid-rows-[1fr_1.3fr_0.8fr] gap-3 sm:h-[540px] md:gap-4 lg:h-[600px]">
          <div
            className="animate-hero-in relative row-span-3 overflow-hidden rounded-2xl"
            style={{ animationDelay: "120ms" }}
          >
            <div ref={mainRef} className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform">
              <img
                src={photoMain}
                alt="Professional cleaning services in Dubai by Cleansameday"
                {...{ fetchpriority: "high" }}
                decoding="async"
                className="animate-zoom-out h-full w-full object-cover"
              />
            </div>
          </div>

          <div
            className="animate-hero-in flex flex-col justify-between rounded-2xl bg-primary p-5 text-white"
            style={{ animationDelay: "220ms" }}
          >
            <p className="text-sm text-white/70">Cleaning services</p>
            <div>
              <p className="text-4xl font-bold md:text-5xl">
                {services.length ? <CountUp end={services.length} /> : "—"}
              </p>
              {minPrice ? (
                <p className="mt-1 text-sm text-white/80">
                  from <span className="font-semibold text-secondary">AED {minPrice}</span>
                </p>
              ) : null}
            </div>
          </div>

          <div
            className="animate-hero-in relative overflow-hidden rounded-2xl"
            style={{ animationDelay: "300ms" }}
          >
            <div ref={sideRef} className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform">
              <img
                src={photoSide}
                alt="Cleaner mopping a floor"
                decoding="async"
                className="animate-zoom-out h-full w-full object-cover"
              />
            </div>
          </div>

          <Link
            to="/about-us"
            className="animate-hero-in group flex items-center justify-between gap-3 rounded-2xl bg-secondary p-5 text-ink transition-colors hover:bg-[#e57a14]"
            style={{ animationDelay: "380ms" }}
          >
            <span>
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <FiClock /> Open 7 days
              </span>
              <span className="text-xs text-ink/70">Learn more about us</span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:-rotate-45">
              <FiArrowRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeSlider;
