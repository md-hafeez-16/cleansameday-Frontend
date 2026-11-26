import { Link } from "react-router-dom";
import { FiMapPin, FiArrowRight } from "react-icons/fi";
import Reveal from "../../components/motion/Reveal";
import SectionHeading from "../../components/layout/SectionHeading";

const areas = [
  "Dubai Marina",
  "Downtown Dubai",
  "Business Bay",
  "Jumeirah Village Circle",
  "Palm Jumeirah",
  "Jumeirah Lakes Towers",
  "Dubai Silicon Oasis",
  "Mirdif",
  "Al Warqa",
  "DAMAC Hills",
  "Motor City",
  "Dubai Creek Harbour",
];

const AreasStrip = () => (
  <section className="section bg-white">
    <div className="container-x">
      <SectionHeading
        eyebrow="Service areas"
        title="Cleaning across Dubai"
        subtitle="Our teams cover 28+ communities. Here are some of the areas we visit most."
        action={
          <Link to="/about-us" className="link-arrow">
            See all areas <FiArrowRight />
          </Link>
        }
      />
      <Reveal as="ul" className="flex flex-wrap gap-3">
        {areas.map((area) => (
          <li key={area}>
            <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-line px-4 py-2 text-[15px] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white">
              <FiMapPin className="text-primary transition-colors group-hover:text-secondary" />
              {area}
            </span>
          </li>
        ))}
      </Reveal>
    </div>
  </section>
);

export default AreasStrip;
