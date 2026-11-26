import { Link } from "react-router-dom";
import { FiCalendar, FiTruck, FiSmile, FiArrowRight } from "react-icons/fi";
import SectionHeading from "../../components/layout/SectionHeading";
import Reveal from "../../components/motion/Reveal";

const steps = [
  {
    icon: FiCalendar,
    title: "Book",
    text: "Click on the Book Now button. Select your date and time for your professional cleaner to come and sparkle your premises.",
  },
  {
    icon: FiTruck,
    title: "Schedule",
    text: "On your selected timings our professional cleaner will come, and get the job done for you as per your requirement.",
  },
  {
    icon: FiSmile,
    title: "Relax",
    text: "There is no such third step. Your Task is completed to your satisfaction. Have Fun.",
  },
];

/**
 * Three steps joined by a track. When the block scrolls into view the orange
 * line fills left-to-right and each step's badge lights up as the line reaches it.
 */
const HowitWork = () => (
  <section id="works" className="section bg-surface">
    <div className="container-x">
      <SectionHeading
        eyebrow="How it works"
        title="How does it work?"
        subtitle="We support you every step of the way — from beginning to end."
        center
      />

      <Reveal className="relative">
        {/* track */}
        <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-0.5 bg-line md:block" aria-hidden="true">
          <div className="h-full origin-left scale-x-0 bg-secondary transition-transform duration-[1600ms] ease-out [.is-visible_&]:scale-x-100" />
        </div>

        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group text-center">
              <span
                className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-line bg-white text-xl text-slate-400 transition-all duration-500 group-hover:-translate-y-1 [.is-visible_&]:border-primary [.is-visible_&]:bg-primary [.is-visible_&]:text-white"
                style={{ transitionDelay: `${300 + i * 550}ms` }}
              >
                <Icon />
                <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-secondary text-xs font-bold text-ink">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-12 text-center">
        <Link to="/navbooking" className="btn-navy">
          Start your booking <FiArrowRight className="btn-arrow" />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default HowitWork;
