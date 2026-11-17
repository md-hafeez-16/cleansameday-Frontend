import { CTA_LOCATIONS, phoneLinkProps } from "../../../utils/tracking";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto bg-surface font-marcellus font-medium">
      <div className="container mx-auto section-padding">
        <div className="content-card seo-content">
          <h1 className="text-2xl md:text-3xl text-primary font-semibold mb-6">
            Privacy Policy
          </h1>

          <h2>Information We Collect</h2>
          <p>
            We collect personal information such as your name, phone number,
            email, and address when you book a cleaning service. This information
            is used to schedule services and communicate with you.
          </p>

          <h2>Payment Information</h2>
          <p>
            We do not store credit card details. All payments are securely
            processed through third-party payment gateways.
          </p>

          <h2>Cookies & Tracking Technologies</h2>
          <p>
            Our website uses cookies to improve your experience. You can manage
            cookie preferences through your browser settings.
          </p>

          <h2>How We Use Your Information</h2>
          <p>
            We use your data to schedule and provide cleaning services, send
            notifications, and improve our platform.
          </p>

          <h2>Data Security</h2>
          <p>
            We implement security measures to protect your personal data.
            However, no online transaction is 100% secure.
          </p>

          <h2>Third-Party Sharing</h2>
          <p>
            We do not sell or rent your personal data. Information may be shared
            with service providers who assist us in delivering our services.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal
            information. Contact us at info@cleansameday.com for any requests.
          </p>

          <h2>Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Please check this
            page for any changes.
          </p>

          <h2>Contact Us</h2>
          <p>
            Email:{" "}
            <a href="mailto:info@cleansameday.com">info@cleansameday.com</a>
            <br />
            Phone: <a {...phoneLinkProps(CTA_LOCATIONS.PRIVACY_PAGE)} className="phone-cta">+971 549 936911</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
