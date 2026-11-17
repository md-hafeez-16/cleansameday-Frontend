import { CTA_LOCATIONS, phoneLinkProps } from "../../../utils/tracking";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto bg-surface font-marcellus font-medium">
      <div className="container mx-auto section-padding">
        <div className="content-card seo-content">
          <h1 className="text-2xl md:text-3xl text-primary font-semibold mb-6">
            Terms and Conditions
          </h1>

          <h2>1. Introduction</h2>
          <p>
            Welcome to SAMEDAY Cleaning Services. By using our services, you
            agree to comply with and be bound by these Terms and Conditions.
          </p>

          <h2>2. Booking and Cancellation</h2>
          <p>
            All bookings must be made in advance through our platform or
            customer service. Cancellations or rescheduling requests must be
            made at least 24 hours before the scheduled service. Late
            cancellations may be subject to a cancellation fee.
          </p>

          <h2>3. Pricing and Payments</h2>
          <p>
            Pricing is displayed on our website and is subject to change without
            prior notice. Payments must be made in full before or at the time
            of service unless otherwise agreed.
          </p>

          <h2>4. Customer Responsibilities</h2>
          <p>
            Customers must provide a safe working environment for our cleaners.
            All valuable and fragile items should be secured before service.
            Any issues must be reported within 24 hours of service completion.
          </p>

          <h2>5. Liability and Damages</h2>
          <p>
            We are not responsible for pre-existing damage or wear and tear of
            property. Any claims of damages must be reported within 24 hours of
            service. Our liability is limited to the cost of the service
            provided.
          </p>

          <h2>6. Termination of Services</h2>
          <p>
            We reserve the right to refuse or terminate services if our staff is
            treated disrespectfully or if conditions are unsafe. Customers will
            be notified if service termination is necessary.
          </p>

          <h2>7. Amendments</h2>
          <p>
            We may update these Terms and Conditions from time to time. It is
            your responsibility to review them periodically.
          </p>

          <h2>8. Contact Information</h2>
          <p>
            Email:{" "}
            <a href="mailto:info@cleansameday.com">info@cleansameday.com</a>
            <br />
            Phone: <a {...phoneLinkProps(CTA_LOCATIONS.TERMS_PAGE)} className="phone-cta">+971 549 936911</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
