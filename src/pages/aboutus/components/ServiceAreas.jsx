import { FiMapPin } from "react-icons/fi";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/layout/SectionHeading";

const areas = [
  "Al Warqa",
  "Muhaisnah",
  "Al Khawaneej",
  "Liwan",
  "Jumeirah Village Circle",
  "Muteena",
  "Al Mizhar",
  "Al Jaddaf",
  "Dubai Creek Harbour",
  "Dubai International City",
  "Ras Al Khor",
  "Dubai Silicon Oasis",
  "Business Bay",
  "Jumeirah Park",
  "Jumeirah Beach Residence",
  "Arjan-Dubailand",
  "Dubai Sports City",
  "Palm Jumeirah",
  "Mirdif",
  "Arbain Ranchees",
  "Dubai Marina",
  "Jumeirah Lakes Towers",
  "Emirates Hills",
  "Downtown Dubai",
  "DAMAC Hills",
  "Jumeirah Village Triangle",
  "Nad Al Sheba",
  "Motor City",
];

const ServiceAreas = () => (
  <section className="section border-t border-line bg-surface">
    <div className="container-x">
      <SectionHeading
        eyebrow="Where we clean"
        title="Service Areas"
        subtitle="We proudly serve the following locations with top-notch quality and dedication."
      />
      <Reveal>
        <ul className="flex flex-wrap gap-3">
          {areas.map((area) => (
            <li key={area}>
              <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[15px] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white">
                <FiMapPin className="text-primary transition-colors group-hover:text-secondary" />
                {area}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default ServiceAreas;
