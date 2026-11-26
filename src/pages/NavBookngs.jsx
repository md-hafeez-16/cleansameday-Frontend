import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaCalendarCheck,
  FaClock,
  FaMapMarkerAlt,
  FaPhone,
  FaShieldAlt,
} from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/layout/PageHero";
import PageShell from "../components/layout/PageShell";
import Reveal from "../components/motion/Reveal";
import { BASE_URL } from "../constants";
import heroImage from "../assets_optimized/images/servicebg.webp";
import ThankYouModal from "../components/ThankYouModal";
import {
  CTA_LOCATIONS,
  FORM_NAMES,
  phoneLinkProps,
  trackFormSubmit,
} from "../utils/tracking";
import { formatBookingDate, formatBookingTime } from "../utils/formatBooking";

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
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

const NavBookings = () => {
  const [services, setServices] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchServices = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/service/getAllServicesNoPage`);
        setServices(res.data?.services || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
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
      const selected = services.find((s) => s._id === formData.service);
      trackFormSubmit(FORM_NAMES.GENERAL_BOOKING, selected?.name);
      setConfirmed({
        firstName: formData.firstName,
        serviceName: selected?.name || selected?.title || "cleaning service",
        date: formData.bookingDate,
        time: formData.time,
      });
      form.reset();
      setFormData(initialFormData);
    } catch (error) {
      console.error(error);
      toast.error("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        url="/navbooking"
        canonicalPath="/navbooking"
        defaults={{
          title: "Book a Cleaning Service | Clean Same Day",
          description:
            "Schedule professional cleaning in Dubai. Same-day booking available for homes and offices.",
          keywords: [],
        }}
      />

      <PageShell>
        <PageHero
          title="Book a Cleaning Service"
          breadcrumb={{ label: "Booking" }}
          image={heroImage}
          subtitle="Fill in your details below and our team will confirm your booking."
        />

        <section className="section-padding pt-10 md:pt-14">

          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-5">
            {/* Info panel */}
            <aside className="space-y-6 lg:sticky lg:top-24 order-2 lg:col-span-2">
              <Reveal
                variant="right"
                className="rounded-xl bg-primary p-6 text-white md:p-7"
              >
                <h3 className="text-xl font-bold !text-white md:text-2xl">
                  Why book with Clean Same Day?
                </h3>
                <ul className="mt-6 space-y-4 text-sm text-white/90">
                  {[
                    { icon: FaShieldAlt, text: "Trained, vetted cleaning professionals" },
                    { icon: FaCalendarCheck, text: "Flexible same-day and scheduled bookings" },
                    { icon: FaClock, text: "On-time service across Dubai" },
                    { icon: FaMapMarkerAlt, text: "Homes, offices, and commercial spaces" },
                  ].map(({ icon: Icon, text }, i) => (
                    <Reveal as="li" key={text} variant="right" delay={150 + i * 100} className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/10 text-secondary">
                        <Icon />
                      </span>
                      {text}
                    </Reveal>
                  ))}
                </ul>
              </Reveal>

              <Reveal variant="right" delay={150} className="card p-6">
                <p className="mb-2 text-sm text-slate-500">Need help booking?</p>
                <a
                  {...phoneLinkProps(CTA_LOCATIONS.BOOKING_PAGE)}
                  className="phone-cta group flex items-center gap-3 text-lg font-bold text-primary transition-colors hover:text-secondary"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-surface text-primary">
                    <FaPhone />
                  </span>
                  +971 549 936911
                </a>
                <a
                  href="mailto:info@cleansameday.com"
                  className="mt-3 block text-sm text-slate-500 transition-colors hover:text-primary"
                >
                  info@cleansameday.com
                </a>
              </Reveal>
            </aside>

            {/* Booking form */}
            <Reveal className="content-card order-1 lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h3 className="form-section-title">Your details</h3>
                  <div className="grid md:grid-cols-2 gap-4">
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
                  </div>
                </div>

                <div>
                  <h3 className="form-section-title">Service & schedule</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="service" className="form-label">
                        Select Service
                      </label>
                      <select
                        name="service"
                        id="service"
                        onChange={handleFormChange}
                        required
                        defaultValue=""
                        className="form-select"
                      >
                        <option value="" disabled>
                          Choose a cleaning service
                        </option>
                        {services.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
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
                </div>

                <div>
                  <h3 className="form-section-title">Service address</h3>
                  <div className="grid md:grid-cols-2 gap-4">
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
                        Address Line 2 <span className="font-normal text-slate-400">(optional)</span>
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
                <p className="text-center text-xs text-slate-400">
                  We&apos;ll call you to confirm the details before your appointment.
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </PageShell>

      <ThankYouModal
        open={!!confirmed}
        onClose={() => setConfirmed(null)}
        title={`Thank you, ${confirmed?.firstName || "there"}!`}
        message={
          <>
            Your booking has been created! We&apos;ve received your request for{" "}
            <strong>{confirmed?.serviceName}</strong> and will reach out soon
            to confirm your appointment.
          </>
        }
        details={
          confirmed && (
            <>
              <p><strong>Date:</strong> {formatBookingDate(confirmed.date)}</p>
              <p><strong>Time:</strong> {formatBookingTime(confirmed.time)}</p>
            </>
          )
        }
      />
    </>
  );
};

export default NavBookings;
