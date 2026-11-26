/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ThankYouModal from "../../../components/ThankYouModal";
import {
  CTA_LOCATIONS,
  FORM_NAMES,
  phoneLinkProps,
  trackFormSubmit,
  whatsappLinkProps,
} from "../../../utils/tracking";
import useSeo from "../../../hooks/useSeo";
import SeoHead from "../../../components/SeoHead";
import PageHero from "../../../components/layout/PageHero";
import PageShell from "../../../components/layout/PageShell";
import Reveal from "../../../components/motion/Reveal";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall, FiMail, FiMapPin, FiClock, FiPlus, FiMinus } from "react-icons/fi";

const ContactUs = () => {
  // 🔹 Dynamic SEO Metadata (managed from admin dashboard)
  const seo = useSeo("/contact-us/");

  // 🔹 Form State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [sentName, setSentName] = useState(null);

  // 🔹 Submit Handler
  const handleSubmit = async (event) => {
    event.preventDefault();

    const reqbody = {
      firstName,
      lastName,
      email,
      phone,
      message: address,
    };

    setSubmitting(true);
    try {
      const res = await axios.post(
        "https://cleansameday.com:4000/api/mailsender/sendEmail",
        reqbody,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 200) {
        trackFormSubmit(FORM_NAMES.CONTACT);
        setSentName(firstName || "there");
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setAddress("");
      } else {
        toast.error("We couldn't send your message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("We couldn't send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // 🔹 FAQs
  const faqs = [
    {
      id: 1,
      question: "What types of cleaning services do you offer?",
      answer:
        "We offer residential, commercial, deep, move-in/move-out, and post-construction cleaning services.",
    },
    {
      id: 2,
      question: "Are your cleaning products safe for pets and children?",
      answer:
        "Yes, we use eco-friendly and non-toxic cleaning products safe for pets and children.",
    },
    {
      id: 3,
      question: "How can I book a cleaning service?",
      answer:
        "You can book via our website or call our support team. We offer flexible scheduling.",
    },
    {
      id: 4,
      question: "Do I need to provide cleaning supplies?",
      answer:
        "No, we bring all necessary cleaning supplies and equipment to your location.",
    },
    {
      id: 5,
      question: "What if I am not satisfied with the cleaning service?",
      answer:
        "If you're not satisfied, let us know within 24 hours — we'll send a team to make it right.",
    },
  ];

  const handleToggle = (id) => {
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  // 🔹 Effects
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* 🔥 Dynamic SEO Metadata (managed from admin dashboard) */}
      <SeoHead
        url="/contact-us/"
        canonicalPath="/contact-us/"
        defaults={{
          title: "Contact Us | Cleansameday",
          description:
            "Get in touch with Cleansameday for professional cleaning services.",
          keywords: [],
        }}
      />

      <PageShell>
        <PageHero
          title={seo?.h1 || "Contact Us"}
          breadcrumb={{ label: "Contact Us" }}
          subtitle="Reach out to us for all your enquiries and assistance. We’re here to help you 24/7."
        />

        <section className="section">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            {/* Contact details */}
            <Reveal>
              <h2 className="text-2xl font-bold">Get In Touch With Us</h2>
              <p className="mt-2 text-slate-600">
                Call, message or visit — whichever is easiest for you.
              </p>

              <ul className="mt-8 divide-y divide-line border-y border-line">
                <li className="flex gap-4 py-5">
                  <FiPhoneCall className="mt-1 shrink-0 text-xl text-primary" />
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <a
                      {...phoneLinkProps(CTA_LOCATIONS.CONTACT_PAGE)}
                      className="phone-cta font-semibold text-ink hover:text-primary"
                    >
                      +971 549 936911
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <FiMail className="mt-1 shrink-0 text-xl text-primary" />
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <a href="mailto:info@cleansameday.com" className="font-semibold text-ink hover:text-primary">
                      info@cleansameday.com
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <FiMapPin className="mt-1 shrink-0 text-xl text-primary" />
                  <div>
                    <p className="text-sm text-slate-500">Office</p>
                    <p className="font-semibold text-ink">
                      Noorani Enayatullah Building F1.127, Hor Al Anz Near Abu Hail, Dubai-UAE
                    </p>
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <FiClock className="mt-1 shrink-0 text-xl text-primary" />
                  <div>
                    <p className="text-sm text-slate-500">Hours</p>
                    <p className="font-semibold text-ink">Available 24/7</p>
                  </div>
                </li>
              </ul>

              <a
                {...whatsappLinkProps(CTA_LOCATIONS.CONTACT_PAGE)}
                className="whatsapp-cta btn mt-6 w-full bg-[#25D366] text-white hover:bg-[#1fb257] sm:w-auto"
              >
                <FaWhatsapp className="text-lg" /> Chat with us on WhatsApp
              </a>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={80} className="content-card">
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold">Send us a message</h2>
                <p className="mt-1 text-sm text-slate-500">We usually reply within 24 hours.</p>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-first" className="form-label">First Name</label>
                    <input
                      id="contact-first"
                      type="text"
                      value={firstName}
                      placeholder="First Name"
                      className="form-input"
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-last" className="form-label">Last Name</label>
                    <input
                      id="contact-last"
                      type="text"
                      value={lastName}
                      placeholder="Last Name"
                      className="form-input"
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="form-label">Phone Number</label>
                    <input
                      id="contact-phone"
                      type="text"
                      value={phone}
                      placeholder="Phone Number"
                      className="form-input"
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="form-label">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      placeholder="Email Address"
                      className="form-input"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="form-label">Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    value={address}
                    className="form-input min-h-[140px] resize-y"
                    placeholder="Type your message here..."
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary mt-6 w-full sm:w-auto sm:px-8"
                >
                  {submitting ? "Sending..." : "Submit"}
                </button>
              </form>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="section border-t border-line bg-surface">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal>
              <p className="kicker">FAQ</p>
              <h2 className="h-section mt-3">Frequently Asked Questions</h2>
              <p className="mt-4 text-slate-600">
                Can&apos;t find what you&apos;re looking for?{" "}
                <a
                  {...phoneLinkProps(CTA_LOCATIONS.CONTACT_PAGE)}
                  className="phone-cta font-semibold text-primary hover:text-secondary"
                >
                  Call us
                </a>
                .
              </p>
            </Reveal>

            <Reveal delay={80} className="divide-y divide-line rounded-xl border border-line bg-white">
              {faqs.map((faq) => {
                const open = expandedId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      onClick={() => handleToggle(faq.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
                    >
                      <span className="font-semibold text-ink">{faq.question}</span>
                      {open ? (
                        <FiMinus className="shrink-0 text-primary" />
                      ) : (
                        <FiPlus className="shrink-0 text-slate-400" />
                      )}
                    </button>
                    <div className="accordion-panel" data-open={open}>
                      <div>
                        <p className="px-5 pb-5 text-slate-600 md:px-6">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>
      </PageShell>

      <ThankYouModal
        open={!!sentName}
        onClose={() => setSentName(null)}
        title={`Thank you, ${sentName}!`}
        message="Your message has reached us. Our team will get back to you as soon as possible, usually within 24 hours."
      />
    </>
  );
};

export default ContactUs;
