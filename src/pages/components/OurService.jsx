/* eslint-disable react/prop-types */
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../../components/layout/SectionHeading";
import ServiceGrid from "../../components/services/ServiceGrid";

/**
 * Home service grid with category tabs. The active tab's underline slides to
 * the selected tab. Data comes from Home (deep + regular cleaning lists).
 */
const OurService = ({ deep = [], regular = [], loading, error }) => {
  const tabs = [
    { key: "all", label: "All services", items: [...deep, ...regular] },
    { key: "deep", label: "Deep cleaning", items: deep },
    { key: "regular", label: "Regular cleaning", items: regular },
  ].filter((t) => t.key === "all" || t.items.length);

  const [active, setActive] = useState("all");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const tabRefs = useRef({});

  useLayoutEffect(() => {
    const el = tabRefs.current[active];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active, deep.length, regular.length]);

  const current = tabs.find((t) => t.key === active) || tabs[0];

  return (
    <section className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title="Explore Our Cleaning Services"
          subtitle="Clear prices and durations up front. Pick a service to see what's included."
          action={
            <Link to="/service" className="link-arrow">
              View all services <FiArrowRight />
            </Link>
          }
        />

        {/* Tabs */}
        <div className="relative mb-8 flex gap-1 overflow-x-auto border-b border-line no-scrollbar" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              ref={(el) => (tabRefs.current[t.key] = el)}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={`whitespace-nowrap px-4 pb-3 pt-1 text-[15px] font-semibold transition-colors ${
                active === t.key ? "text-primary" : "text-slate-500 hover:text-ink"
              }`}
            >
              {t.label}
              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs transition-colors ${
                  active === t.key ? "bg-primary text-white" : "bg-surface text-slate-500"
                }`}
              >
                {t.items.length}
              </span>
            </button>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0 h-0.5 bg-secondary transition-all duration-500 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          />
        </div>

        <div key={active}>
          <ServiceGrid
            services={current.items.slice(0, 8)}
            loading={loading}
            error={error}
            emptyText="No services available."
            columns="lg:grid-cols-4"
            mobileRail
          />
        </div>
      </div>
    </section>
  );
};

export default OurService;
