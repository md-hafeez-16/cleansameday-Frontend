import { FiEye, FiTarget, FiAward } from "react-icons/fi";
import Reveal from "../../../components/motion/Reveal";
import SectionHeading from "../../../components/layout/SectionHeading";

const items = [
  {
    icon: FiEye,
    title: "Our Vision",
    text: "Our vision is maintaining a pest-free environment without hazarding public health and the ecosystem.",
  },
  {
    icon: FiTarget,
    title: "Our Mission",
    text: "Our mission is to provide our clients with the highest level of pest control and cleaning service in a cost-effective manner.",
  },
  {
    icon: FiAward,
    title: "Our Values",
    text: "We are committed to excellence through the systematic and disciplined management of our operations.",
  },
];

const OurVision = () => (
  <section className="section bg-surface">
    <div className="container-x">
      <SectionHeading
        eyebrow="Our Value"
        title="Leading the way with high-standard cleaning solutions"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal
            key={title}
            delay={i * 90}
            className="group card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-[0_24px_48px_-20px_rgba(47,45,120,0.3)]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-surface text-xl text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white">
              <Icon />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-slate-600">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default OurVision;
