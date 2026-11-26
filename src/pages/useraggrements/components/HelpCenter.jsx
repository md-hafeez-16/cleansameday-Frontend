import { useEffect } from "react";
import { CTA_LOCATIONS, phoneLinkProps } from "../../../utils/tracking";
import PageHero from "../../../components/layout/PageHero";
import PageShell from "../../../components/layout/PageShell";
import Reveal from "../../../components/motion/Reveal";

const HelpCenter = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PageShell>
      <PageHero title="Help Center" breadcrumb={{ label: "Help Center" }} subtitle="Answers about bookings, payments and our service guarantee." />
      <section className="section-padding !max-w-4xl">
        <Reveal className="content-card seo-content md:!p-14">

          <h2>1. General Inquiries</h2>
          <p>
            If you have any questions about our cleaning services, pricing, or
            scheduling, feel free to contact us via email or phone. Our support
            team is happy to assist you.
          </p>

          <h2>2. Booking and Scheduling</h2>
          <p>
            You can book a cleaning service through our website or by contacting
            us directly. Please note that all bookings are subject to
            availability.
          </p>

          <h2>3. Payment & Billing</h2>
          <p>
            We accept multiple payment methods, including credit cards, bank
            transfers, and cash payments. For invoices and billing-related
            inquiries, please reach out to our support team.
          </p>

          <h2>4. Service Cancellation & Refund Policy</h2>
          <p>
            You may cancel or reschedule your appointment up to 24 hours in
            advance without any cancellation fee. Late cancellations may incur
            charges. Refunds are processed based on our company&apos;s refund
            policy.
          </p>

          <h2>5. Cleaning Service Guarantee</h2>
          <p>
            We strive for 100% customer satisfaction. If you are not satisfied
            with our service, please contact us within 24 hours, and we will
            arrange a re-cleaning or offer a suitable resolution.
          </p>

          <h2>6. Safety & Hygiene</h2>
          <p>
            Our cleaners follow strict hygiene protocols, including wearing
            gloves and masks when required. We use eco-friendly and safe cleaning
            products to ensure the safety of your home and family.
          </p>

          <h2>7. Contact Support</h2>
          <p>If you need further assistance, please contact our support team:</p>
          <p>
            Email:{" "}
            <a href="mailto:info@cleansameday.com">info@cleansameday.com</a>
            <br />
            Phone: <a {...phoneLinkProps(CTA_LOCATIONS.HELP_CENTER)} className="phone-cta">+971 549 936911</a>
          </p>
        </Reveal>
      </section>
    </PageShell>
  );
};

export default HelpCenter;
