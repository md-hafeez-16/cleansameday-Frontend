import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import useSeo from "../../../hooks/useSeo";
import SeoHead from "../../../components/SeoHead";
import PageHero from "../../../components/layout/PageHero";
import PageShell from "../../../components/layout/PageShell";
import Reveal from "../../../components/motion/Reveal";
import OurVision from "./OurVision";
import AboutbookSection from "./AboutbookSection";
import ServiceTimings from "./ServiceTimings";
import ServiceAreas from "./ServiceAreas";

const checklist = [
  "Highly trained professionals",
  "Flexible scheduling",
  "Tailored cleaning solutions",
  "Eco-friendly products",
  "Free project sample",
  "Customer-centered approach",
];

const pillars = [
  {
    title: "Professional Expertise",
    text: "Our skilled team brings years of experience to provide reliable and efficient cleaning solutions.",
  },
  {
    title: "Eco-Friendly Approach",
    text: "We use sustainable, eco-friendly products to protect both your space and the environment.",
  },
  {
    title: "Attention To Detail",
    text: "We leave no corner untouched, ensuring a thorough and meticulous clean every time.",
  },
];

const AboutUs = () => {
  const seo = useSeo("/about-us/");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* 🔥 Dynamic SEO Metadata (managed from admin dashboard) */}
      <SeoHead
        url="/about-us/"
        canonicalPath="/about-us/"
        defaults={{
          title: "About Cleansameday",
          description:
            "Learn more about Cleansameday – Dubai’s trusted cleaning service.",
          keywords: [],
        }}
      />

      <PageShell>
        <PageHero
          title={seo?.h1 || "Affordable Cleaning Services in Dubai"}
          breadcrumb={{ label: "About Us" }}
          subtitle="Professional cleaning for homes and businesses across Dubai — done carefully, with eco-friendly products."
        />

        {/* Who we are */}
        <section className="section">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="img-wipe overflow-hidden rounded-2xl">
              <img
                className="aspect-[4/3] w-full object-cover"
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw1fHxob21lfGVufDB8MHx8fDE3MTA0OTAwNjl8MA&ixlib=rb-4.0.3&q=80&w=1080"
                alt="Professional home cleaning in Dubai"
                loading="lazy"
                decoding="async"
              />
            </Reveal>

            <Reveal delay={80}>
              <p className="kicker">Who we are</p>
              <h2 className="h-section mt-3">
                <span className="mask-line"><span>Transforming spaces with expert care</span></span>
              </h2>
              <p className="mt-5 text-slate-600">
                With customized solutions tailored to your specific needs, we
                ensure your home or business is spotless and well-maintained.
                Using eco-friendly products and proven techniques, we bring a
                fresh, clean look.
              </p>

              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {checklist.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[15px] text-ink">
                    <FiCheck className="shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link to="/contact-us" className="btn-navy mt-8">
                Contact us <FiArrowRight className="btn-arrow" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Our promise */}
        <section className="section border-t border-line">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <p className="kicker">Our promise</p>
              <h2 className="h-section mt-3">
                <span className="mask-line"><span>Dedicated to excellence in every clean</span></span>
              </h2>
              <p className="mt-5 text-slate-600">
                Our team delivers top-notch cleaning with eco-friendly
                products, focusing on every detail to ensure a spotless,
                inviting space.
              </p>

              <dl className="mt-8 divide-y divide-line border-y border-line">
                {pillars.map(({ title, text }) => (
                  <div key={title} className="group py-5 transition-[padding] duration-300 hover:pl-3">
                    <dt className="text-[17px] font-semibold text-ink transition-colors group-hover:text-primary">{title}</dt>
                    <dd className="mt-1 text-slate-600">{text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={80} className="img-wipe order-1 overflow-hidden rounded-2xl lg:order-2">
              <img
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxMXx8aG9tZXxlbnwwfDB8fHwxNzEwNDkwMDcwfDA&ixlib=rb-4.0.3&q=80&w=1080"
                alt="Affordable cleaning company in Dubai"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </section>

        <OurVision />
        <ServiceTimings />
        <ServiceAreas />
        <AboutbookSection />
      </PageShell>
    </>
  );
};

export default AboutUs;
