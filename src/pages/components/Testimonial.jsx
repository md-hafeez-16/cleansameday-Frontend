/* eslint-disable react/prop-types */
import SectionHeading from "../../components/layout/SectionHeading";

const testimonials = [
  {
    id: 1,
    text: "The cleaning team was exceptional! They left every corner spotless, and I couldn't be happier with the results.I am truly impressed with your work today. The way you cleaned every corner of the kitchen with such care and attention to detail was outstanding. Thank you so much for your great effort and dedication—it really made a big difference. Well done!",
    name: "Ahmed Al Mansoori",
    role: "Homeowner",
    avatar: "https://randomuser.me/api/portraits/men/81.jpg",
  },
  {
    id: 2,
    text: "Professional and efficient! The service saved me so much time, and my home has never looked better.",
    name: "Mohammed Bin Sultan",
    role: "Business Owner",
    avatar: "https://randomuser.me/api/portraits/men/82.jpg",
  },
  {
    id: 3,
    text: "I highly recommend this cleaning service. They are reliable, thorough, and always exceed expectations.",
    name: "Omar Al Shamsi",
    role: "Property Manager",
    avatar: "https://randomuser.me/api/portraits/men/83.jpg",
  },
  {
    id: 4,
    text: "They took care of everything with such attention to detail. I can't thank them enough for the amazing job.",
    name: "Abdullah Al Nuaimi",
    role: "Tenant",
    avatar: "https://randomuser.me/api/portraits/men/84.jpg",
  },
  {
    id: 5,
    text: "Affordable and top-notch service! My house looks brand new after their deep cleaning session.",
    name: "Khalid Al Habtoor",
    role: "Homeowner",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

const Card = ({ t, hidden }) => (
  <figure
    aria-hidden={hidden || undefined}
    className="group mx-3 flex w-[300px] shrink-0 flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_20px_40px_-20px_rgba(47,45,120,0.35)] md:w-[380px]"
  >
    <span className="text-5xl font-bold leading-none text-secondary/30 transition-colors duration-500 group-hover:text-secondary" aria-hidden="true">
      &ldquo;
    </span>
    <blockquote className="mt-1 line-clamp-4 flex-1 text-[15px] leading-relaxed text-slate-700">
      {t.text}
    </blockquote>
    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
      <img
        src={t.avatar}
        alt={hidden ? "" : t.name}
        loading="lazy"
        decoding="async"
        className="h-10 w-10 rounded-full object-cover"
      />
      <span>
        <span className="block text-sm font-semibold text-ink">{t.name}</span>
        <span className="block text-xs text-slate-500">{t.role}</span>
      </span>
    </figcaption>
  </figure>
);

const Testimonial = () => (
  <section className="section overflow-hidden bg-surface">
    <div className="container-x">
      <SectionHeading eyebrow="Reviews" title="What our customers say" center />
    </div>
    <div className="marquee-pause [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div className="flex w-max animate-marquee-slow py-4">
        {[0, 1].map((copy) =>
          testimonials.map((t) => <Card key={`${copy}-${t.id}`} t={t} hidden={copy === 1} />)
        )}
      </div>
    </div>
  </section>
);

export default Testimonial;
