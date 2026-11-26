import { Link } from "react-router-dom";
import { FiClock, FiMessageCircle, FiShield, FiHeart, FiRefreshCw } from "react-icons/fi";
import photo from "../../assets_optimized/images/villaclean.webp";
import Reveal from "../../components/motion/Reveal";
import useParallax from "../../components/motion/useParallax";

const reasons = [
  {
    icon: FiClock,
    title: "Quick Availability",
    text: "We are available all day all week. You can book your cleaning anytime and we will get the job done for you ASAP.",
  },
  {
    icon: FiMessageCircle,
    title: "Always In Touch",
    text: "You can get benefit from our online booking service 24/7 or you can message us anytime you like.",
  },
  {
    icon: FiShield,
    title: "Your Safety",
    text: "Your Safety is our first priority. That is the reason we do all possible background checks for our employees.",
  },
  {
    icon: FiHeart,
    title: "Hygiene Goals",
    text: "One of the most important thing to us is Your Health that is why we emphasis on using Green products for cleaning.",
  },
];

const WhyChooseUs = () => {
  const parallaxRef = useParallax(-0.1);

  return (
    <section className="section bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Photo with parallax + promise card */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="img-wipe relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <div ref={parallaxRef} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
              <img
                src={photo}
                alt="A clean, freshly serviced living room in Dubai"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-xl bg-white p-5 shadow-[0_20px_40px_-20px_rgba(20,20,43,0.35)] sm:left-auto sm:right-8 sm:max-w-xs">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-ink">
                <FiRefreshCw />
              </span>
              <div>
                <p className="font-semibold text-ink">Our re-clean promise</p>
                <p className="mt-1 text-sm text-slate-600">
                  Not satisfied? Tell us within 24 hours and we&apos;ll make it right.{" "}
                  <Link to="/helpcenter" className="font-semibold text-primary hover:text-secondary">
                    Details
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="kicker flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" aria-hidden="true" />
              Why choose us
            </p>
            <h2 className="h-section mt-3">
              <span className="mask-line">
                <span>Cleaning you can rely on, every visit</span>
              </span>
            </h2>
          </Reveal>

          <ul className="mt-8 space-y-2">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                as="li"
                key={title}
                delay={i * 90}
                className="group flex gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-line hover:bg-surface"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-surface text-lg text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon />
                </span>
                <div>
                  <h3 className="text-[17px] font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
