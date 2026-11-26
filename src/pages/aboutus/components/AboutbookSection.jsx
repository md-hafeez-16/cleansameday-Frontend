import { Link } from "react-router-dom";
import img from "../../../assets_optimized/backgroundimages/bg24.webp";
import Reveal from "../../../components/motion/Reveal";

const AboutbookSection = () => (
  <section className="section">
    <div className="container-x">
      <Reveal className="grid overflow-hidden rounded-2xl bg-primary md:grid-cols-2">
        <div className="flex flex-col justify-center p-8 md:p-12">
          <h2 className="h-section !text-white">Book your cleaning service today for pristine results</h2>
          <p className="mt-4 text-white/70">Schedule a Consultation with Our Experts</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/navbooking" className="btn-primary">
              Book A Service
            </Link>
            <Link to="/contact-us" className="btn-outline-light">
              Contact us
            </Link>
          </div>
        </div>
        <div className="img-wipe overflow-hidden">
        <img
          src={img}
          alt="Cleaner mopping a floor"
          loading="lazy"
          decoding="async"
          className="h-64 w-full object-cover md:h-full"
        />
        </div>
      </Reveal>
    </div>
  </section>
);

export default AboutbookSection;
