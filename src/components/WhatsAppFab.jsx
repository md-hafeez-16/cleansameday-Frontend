import { FaWhatsapp } from "react-icons/fa";
import { CTA_LOCATIONS, whatsappLinkProps } from "../utils/tracking";

const WhatsAppFab = () => (
  <a
    {...whatsappLinkProps(CTA_LOCATIONS.FLOATING)}
    aria-label="Chat with Clean Same Day on WhatsApp"
    className="whatsapp-cta fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-raised transition-transform duration-200 hover:scale-105"
  >
    <FaWhatsapp className="text-[30px]" />
  </a>
);

export default WhatsAppFab;
