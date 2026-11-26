import Reveal from "../../../components/motion/Reveal";

const timings = [
  { day: "Sunday", time: "9:00 AM - 6:00 PM" },
  { day: "Monday", time: "8:00 AM - 10:00 AM" },
  { day: "Tuesday", time: "8:00 AM - 10:00 PM" },
  { day: "Wednesday", time: "8:00 AM - 10:00 PM" },
  { day: "Thursday", time: "8:00 AM - 10:00 PM" },
  { day: "Friday", time: "8:00 AM - 10:00 PM" },
  { day: "Saturday", time: "8:00 AM - 10:00 PM" },
];

const ServiceTimings = () => {
  const today = new Date().getDay(); // Sunday = 0, matching the list order

  return (
    <section className="section">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="kicker">Opening hours</p>
          <h2 className="h-section mt-3">Service Timings</h2>
          <p className="mt-4 text-slate-600">
            Quality service, always on time. Your satisfaction is our priority.
          </p>
          <p className="mt-3 text-slate-600">
            We are available <span className="font-semibold text-ink">24/7</span> to
            serve you anytime, anywhere!
          </p>
        </Reveal>

        <Reveal delay={80}>
          <table className="w-full overflow-hidden rounded-xl border border-line text-[15px]">
            <tbody className="divide-y divide-line">
              {timings.map((slot, i) => {
                const isToday = i === today;
                return (
                  <tr key={slot.day} className={isToday ? "bg-surface" : "bg-white"}>
                    <th scope="row" className="px-5 py-3.5 text-left font-medium text-ink">
                      {slot.day}
                      {isToday && (
                        <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-[11px] font-semibold text-white">
                          Today
                        </span>
                      )}
                    </th>
                    <td className="px-5 py-3.5 text-right text-slate-600">{slot.time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
};

export default ServiceTimings;
