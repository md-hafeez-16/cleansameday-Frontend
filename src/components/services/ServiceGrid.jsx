/* eslint-disable react/prop-types */
import ServiceCard from "../ServiceCard";
import Reveal from "../motion/Reveal";

/** Shared loading / error / empty / grid states for the service listing pages. */
const ServiceGrid = ({ services, loading, error, emptyText, columns = "lg:grid-cols-3", mobileRail = false }) => {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${columns}`}>
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="aspect-[16/10] animate-pulse bg-surface" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="card mx-auto max-w-lg p-10 text-center">
        <p className="text-red-600">{error}</p>
        <button type="button" onClick={() => window.location.reload()} className="btn-outline mt-5">
          Try again
        </button>
      </div>
    );
  }

  if (!services.length) {
    return <p className="card mx-auto max-w-lg p-10 text-center text-slate-500">{emptyText}</p>;
  }

  // On phones the home page shows services as a swipeable rail instead of a long stack.
  const wrap = mobileRail
    ? `no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 ${columns}`
    : `grid grid-cols-1 gap-6 sm:grid-cols-2 ${columns}`;

  return (
    <div className={wrap}>
      {services.map((service, i) => (
        <Reveal
          key={service._id}
          delay={(i % 4) * 70}
          className={mobileRail ? "w-[80%] shrink-0 snap-start sm:w-auto" : ""}
        >
          <ServiceCard service={service} to={`/${service.slug}`} />
        </Reveal>
      ))}
    </div>
  );
};

export default ServiceGrid;
