import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall, FiMail, FiMapPin, FiArrowRight } from "react-icons/fi";
import {
  CTA_LOCATIONS,
  phoneLinkProps,
  whatsappLinkProps,
} from "../utils/tracking";
import { IoLogoTiktok } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { MdFacebook } from "react-icons/md";
import logo from "../assets/images/Samedayfinal.png";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about-us" },
  { name: "Services", path: "/service" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact-us" },
];

const serviceLinks = [
  { name: "Deep Cleaning", path: "/deep-cleaning-services-in-dubai" },
  { name: "Cleaning Services", path: "/service" },
  { name: "Gallery", path: "/gallery" },
  { name: "Book a Service", path: "/navbooking" },
];

const socialLinks = [
  { href: "https://x.com/samedayclean0", label: "X / Twitter", icon: RiTwitterXFill },
  { href: "https://www.instagram.com/samedaycleaning_dubai/", label: "Instagram", icon: FaInstagram },
  { href: "https://www.facebook.com/share/1AfRGEsnaK/", label: "Facebook", icon: MdFacebook },
  { href: "https://www.tiktok.com/@sameday.cleaning?_t=ZS-8zBz5ypz8l6&_r=1", label: "TikTok", icon: IoLogoTiktok },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full">
      {/* Call-to-action strip */}
      <div className="bg-primary">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-bold text-white md:text-[28px]">
              Book Affordable Services: Save Time and Money With Us!
            </p>
            <p className="mt-2 text-white/70">
              Same-day and scheduled cleaning for homes and offices across Dubai.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to="/navbooking" className="btn-primary">
              Book a service <FiArrowRight className="btn-arrow" />
            </Link>
            <a
              {...whatsappLinkProps(CTA_LOCATIONS.FOOTER)}
              className="whatsapp-cta btn-outline-light"
            >
              <FaWhatsapp className="text-lg" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#111127] text-white/70">
        <div className="container-x py-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-4">
              <Link to="/" className="inline-block rounded-lg bg-white p-2.5">
                <img
                  src={logo}
                  alt="Clean Same Day logo"
                  loading="lazy"
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-relaxed">
                Professional cleaning services for homes and businesses across Dubai.
              </p>
              <div className="mt-5 flex gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-md border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:bg-secondary hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-2">
              <h4 className="mb-4 text-sm font-semibold !text-white">Company</h4>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="link-underline transition-colors hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="mb-4 text-sm font-semibold !text-white">Services</h4>
              <ul className="space-y-2.5 text-sm">
                {serviceLinks.map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="link-underline transition-colors hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact + Newsletter */}
            <div className="sm:col-span-2 lg:col-span-4">
              <h4 className="mb-4 text-sm font-semibold !text-white">Get in touch</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    {...phoneLinkProps(CTA_LOCATIONS.FOOTER)}
                    className="phone-cta inline-flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <FiPhoneCall className="text-secondary" /> +971 549 936911
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@cleansameday.com"
                    className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <FiMail className="text-secondary" /> info@cleansameday.com
                  </a>
                </li>
                <li className="inline-flex items-start gap-3">
                  <FiMapPin className="mt-1 shrink-0 text-secondary" />
                  F1-127, Hor Al Anz, Dubai, UAE
                </li>
              </ul>

              <p className="mb-2 mt-7 text-sm font-semibold text-white">Newsletter</p>
              <div className="flex max-w-sm gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  aria-label="Newsletter email"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3.5 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
                />
                <button
                  type="button"
                  className="h-10 shrink-0 rounded-lg bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-secondary"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row md:items-center">
            <p>
              © {year} Same Day Cleaning Services. All rights reserved. Designed &amp; Developed by{" "}
              <a
                href="https://pushpulltechnologys.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white"
              >
                PushPull Technologys
              </a>
            </p>
            <ul className="flex items-center gap-5">
              <li>
                <Link to="/terms" className="hover:text-white">
                  Terms
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/helpcenter" className="hover:text-white">
                  Help
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="overflow-hidden" aria-hidden="true">
          <p className="container-x select-none whitespace-nowrap pb-6 text-[14vw] font-bold leading-none tracking-tight text-white/[0.06] lg:text-[10.5rem]">
            Clean Same Day
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
