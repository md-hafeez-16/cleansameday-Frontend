/* eslint-disable react/prop-types */
import CountUp from "../../components/motion/CountUp";
import Reveal from "../../components/motion/Reveal";
import photo from "../../assets_optimized/images/servicebg.webp";

/** Navy band of key figures; numbers count up when scrolled into view. */
const StatsBand = ({ serviceCount = 0 }) => {
  const stats = [
    { end: serviceCount, suffix: "", label: "Cleaning services" },
    { end: 28, suffix: "+", label: "Dubai areas covered" },
    { end: 7, suffix: "", label: "Days a week" },
    { end: 24, suffix: "/7", label: "Online booking" },
  ].filter((s) => s.end > 0);

  return (
    <section className="relative overflow-hidden bg-primary">
      <img
        src={photo}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-10"
      />
      <Reveal className="container-x relative grid grid-cols-2 gap-y-10 py-14 md:py-16 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}
          >
            <p className="text-4xl font-bold text-white md:text-5xl">
              <CountUp end={s.end} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-white/65">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
};

export default StatsBand;
