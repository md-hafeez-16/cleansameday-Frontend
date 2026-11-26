import { FaInstagram } from "react-icons/fa";
import { FiPhoneCall, FiMail, FiClock } from "react-icons/fi";
import { CTA_LOCATIONS, phoneLinkProps } from "../utils/tracking";
import { RiTwitterXFill } from "react-icons/ri";
import { IoLogoTiktok } from "react-icons/io5";
import { MdFacebook } from "react-icons/md";

const socialLinks = [
  {
    href: "https://x.com/samedayclean0",
    label: "Twitter / X",
    icon: RiTwitterXFill,
  },
  {
    href: "https://www.instagram.com/samedaycleaning_dubai/",
    label: "Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://www.facebook.com/share/1AfRGEsnaK/",
    label: "Facebook",
    icon: MdFacebook,
  },
  {
    href: "https://www.tiktok.com/@sameday.cleaning?_t=ZS-8zBz5ypz8l6&_r=1",
    label: "TikTok",
    icon: IoLogoTiktok,
  },
];

const Header = () => (
  <div className="bg-primary text-white/85">
    <div className="container-x flex items-center justify-between py-2 text-[13px]">
      <div className="flex items-center gap-6">
        <a
          {...phoneLinkProps(CTA_LOCATIONS.HEADER)}
          className="phone-cta inline-flex items-center gap-2 hover:text-white"
        >
          <FiPhoneCall className="text-secondary" />
          +971 549 936911
        </a>
        <a
          href="mailto:info@cleansameday.com"
          className="hidden items-center gap-2 hover:text-white sm:inline-flex"
        >
          <FiMail className="text-secondary" />
          info@cleansameday.com
        </a>
        <span className="hidden items-center gap-2 lg:inline-flex">
          <FiClock className="text-secondary" />
          Open 7 days a week across Dubai
        </span>
      </div>

      <div className="flex items-center gap-3.5">
        {socialLinks.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-white/70 transition-colors hover:text-white"
          >
            <Icon className="h-3.5 w-3.5" />
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default Header;
