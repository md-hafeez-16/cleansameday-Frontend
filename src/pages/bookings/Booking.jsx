import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useParams } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaCalendarCheck, FaPhoneAlt, FaBroom } from "react-icons/fa";
import PageHero from "../../components/layout/PageHero";
import PageShell from "../../components/layout/PageShell";
import Reveal from "../../components/motion/Reveal";
import { BASE_URL } from "../../constants";
import heroImage from "../../assets_optimized/images/servicebg.webp";
import ThankYouModal from "../../components/ThankYouModal";
import { FORM_NAMES, trackFormSubmit } from "../../utils/tracking";
import { formatBookingDate, formatBookingTime } from "../../utils/formatBooking";

const Booking = () => {
  const { id } = useParams();
  const location = useLocation();
  const serviceName = location.state?.service || "Selected Service";
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const emptyForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: id,
    bookingDate: "",
    time: "",
    address: {
      addressLine1: "",
      addressLine2: "",
      buildingNumber: "",
      city: "",
      state: "",
      landmark: "",
      pinCode: "",
    },
  };
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    if (name.includes("address.")) {
      const addressField = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [addressField]: value },
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);

    try {
      await axios.post(`${BASE_URL}/booking/initiateBooking`, formData);
      trackFormSubmit(FORM_NAMES.SERVICE_BOOKING, serviceName);
      setConfirmed({
        firstName: formData.firstName,
        date: formData.bookingDate,
        time: formData.time,
      });
      form.reset();
      setFormData(emptyForm);
    } catch (error) {
      console.error(error);
      toast.error("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      <PageHero
        title="Book Your Service"
        breadcrumb={{ label: "Booking" }}
        image={heroImage}
        subtitle="Just a few details and your clean is on the calendar."
      />

      <section className="section-padding pt-10 md:pt-14">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-5">
          {/* Summary */}
          <aside className="lg:sticky lg:top-24 order-2 lg:col-span-2">
            <Reveal
              variant="right"
              className="rounded-xl bg-primary p-6 text-white md:p-7"
            >
              <p className="text-sm font-semibold text-secondary">Your booking</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight !text-white">
                {serviceName}
              </h2>
              <p className="mt-3 text-sm text-white/75">
                Complete the form to schedule your cleaning appointment.
              </p>

              <ol className="mt-7 space-y-4 text-sm">
                {[
                  { icon: FaCalendarCheck, text: "Choose your preferred date & time" },
                  { icon: FaPhoneAlt, text: "Our team calls you to confirm" },
                  { icon: FaBroom, text: "Your professional cleaner arrives" },
                ].map(({ icon: Icon, text }, i) => (
                  <Reveal as="li" key={text} variant="right" delay={150 + i * 100} className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/10 text-secondary">
                      <Icon />
                    </span>
                    <span className="text-white/90">{text}</span>
                  </Reveal>
                ))}
              </ol>
            </Reveal>
          </aside>

          <Reveal className="content-card order-1 lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="service" className="form-label">
                  Service
                </label>
                <input
                  type="text"
                  id="service"
                  value={serviceName}
                  readOnly
                  className="form-input cursor-not-allowed !bg-surface font-semibold"
                />
              </div>

              <div>
                <h3 className="form-section-title">Your details & schedule</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="form-label">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      id="firstName"
                      onChange={handleFormChange}
                      required
                      placeholder="First name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="form-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      id="lastName"
                      onChange={handleFormChange}
                      required
                      placeholder="Last name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      onChange={handleFormChange}
                      required
                      placeholder="+971 5X XXX XXXX"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      onChange={handleFormChange}
                      required
                      placeholder="you@email.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="bookingDate" className="form-label">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="bookingDate"
                      id="bookingDate"
                      onChange={handleFormChange}
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="form-label">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      name="time"
                      id="time"
                      onChange={handleFormChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="form-section-title">Service address</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label htmlFor="addressLine1" className="form-label">
                      Address Line 1
                    </label>
                    <input
                      type="text"
                      name="address.addressLine1"
                      id="addressLine1"
                      onChange={handleFormChange}
                      required
                      placeholder="Street address"
                      className="form-input"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="addressLine2" className="form-label">
                      Address Line 2 (optional)
                    </label>
                    <input
                      type="text"
                      name="address.addressLine2"
                      id="addressLine2"
                      onChange={handleFormChange}
                      placeholder="Apartment, suite, etc."
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="buildingNumber" className="form-label">
                      Building / Villa No.
                    </label>
                    <input
                      type="text"
                      name="address.buildingNumber"
                      id="buildingNumber"
                      onChange={handleFormChange}
                      required
                      placeholder="Building number"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="form-label">
                      City / Area
                    </label>
                    <input
                      type="text"
                      name="address.city"
                      id="city"
                      onChange={handleFormChange}
                      required
                      placeholder="e.g. Dubai Marina"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className="form-label">
                      Emirate
                    </label>
                    <input
                      type="text"
                      name="address.state"
                      id="state"
                      onChange={handleFormChange}
                      required
                      placeholder="Dubai"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="landmark" className="form-label">
                      Landmark
                    </label>
                    <input
                      type="text"
                      name="address.landmark"
                      id="landmark"
                      onChange={handleFormChange}
                      required
                      placeholder="Nearby landmark"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="pinCode" className="form-label">
                      PIN / Postal Code
                    </label>
                    <input
                      type="text"
                      name="address.pinCode"
                      id="pinCode"
                      onChange={handleFormChange}
                      required
                      placeholder="Postal code"
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full !py-3.5"
              >
                {submitting && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
                )}
                {submitting ? "Submitting..." : "Confirm Booking"}
                {!submitting && <FaArrowRightLong />}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <ThankYouModal
        open={!!confirmed}
        onClose={() => setConfirmed(null)}
        title={`Thank you, ${confirmed?.firstName || "there"}!`}
        message={
          <>
            Your <strong>{serviceName}</strong> booking has been created
            successfully. Our team will call you shortly to confirm the details.
          </>
        }
        details={
          confirmed && (
            <>
              <p><strong>Service:</strong> {serviceName}</p>
              <p><strong>Date:</strong> {formatBookingDate(confirmed.date)}</p>
              <p><strong>Time:</strong> {formatBookingTime(confirmed.time)}</p>
            </>
          )
        }
      />
    </PageShell>
  );
};

export default Booking;
