/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiChevronRight, FiClock, FiMaximize2, FiPhoneCall } from "react-icons/fi";
import { useSeoState } from "../../../hooks/useSeo";
import useResolvedImages from "../../../hooks/useResolvedImages";
import SeoHead from "../../../components/SeoHead";
import SeoBody from "../../../components/SeoBody";
import ImageLightbox from "../../../components/ImageLightbox";
import normalizeSeoUrl from "../../../utils/seoUrl";
import {
  CTA_LOCATIONS,
  phoneLinkProps,
  whatsappLinkProps,
} from "../../../utils/tracking";

// Neutral placeholder shown when a service image is missing or fails to load.
const SmartImage = ({ src, alt, className, onClick, eager = false }) => {
  const [failed, setFailed] = useState(!src);
  const clickable = Boolean(onClick && src && !failed);

  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-[#ECECF6] text-primary/60 ${className}`}>
        <span className="px-3 text-center text-sm font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      {...(eager ? { fetchpriority: "high" } : {})}
      decoding="async"
      onClick={onClick}
      onError={() => setFailed(true)}
      className={`${className}${clickable ? " cursor-zoom-in" : ""}`}
    />
  );
};

const perks = [
  "Trained & vetted professionals",
  "Eco-friendly products",
  "Same-day availability",
  "Re-clean if you're not satisfied (within 24 hours)",
];

const LoadingState = () => (
  <div className="container-x py-10">
    <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
    <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-slate-200" />
    <div className="mt-8 grid gap-8 lg:grid-cols-3">
      <div className="aspect-[16/10] animate-pulse rounded-xl bg-surface lg:col-span-2" />
      <div className="h-80 animate-pulse rounded-xl bg-surface" />
    </div>
    <p className="sr-only">Loading service details...</p>
  </div>
);

const ServiceDetails = () => {
  const { serviceSlug } = useParams(); // 👈 from URL
  const location = useLocation();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const API_BASE =
    import.meta.env.VITE_APP_BASE_URL || "https://cleansameday.com:4000/api";

  // ✅ Exact SEO key for this route (managed from admin dashboard)
  const seoUrl = normalizeSeoUrl(location.pathname);
  const { seo, loaded: seoLoaded } = useSeoState(seoUrl);
  const resolvedImages = useResolvedImages(
    service?.imgUrl,
    service?.name || "Service image"
  );

  // ✅ Fetch Service by SLUG
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const fetchService = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await axios.get(
          `${API_BASE}/service/getServiceBySlug/${serviceSlug}`
        );

        if (res.data.success) {
          setService(res.data.serviceDoc);
        } else {
          setService(null);
          setNotFound(true);
        }
      } catch (error) {
        console.error("Service fetch error:", error);
        setService(null);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (serviceSlug) fetchService();
  }, [serviceSlug, API_BASE]);

  if (loading || !seoLoaded) {
    return <LoadingState />;
  }

  if (notFound || !service) {
    return (
      <div className="container-x flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-sm font-semibold text-secondary">404</p>
        <h1 className="mt-2 text-3xl font-bold">Service not found</h1>
        <p className="mb-8 mt-3 text-slate-600">
          This service may have moved or no longer exists.
        </p>
        <button type="button" onClick={() => navigate("/service")} className="btn-navy">
          View all services
        </button>
      </div>
    );
  }

  const images = resolvedImages;
  const mainImage = images[0];
  const thumbs = images.slice(1, 5);
  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const whatsappProps = whatsappLinkProps(CTA_LOCATIONS.SERVICE_DETAIL, {
    serviceName: service.name,
    message: `Hi, I'd like to book the "${service.name}" service.`,
  });
  const goToBooking = () =>
    navigate(`/bookings/${service._id}`, {
      state: { service: service.name },
    });

  // Service description may be plain text/markdown today or rich HTML later.
  const description = service.description || "";
  const descriptionIsHtml = /<\/?[a-z][\s\S]*>/i.test(description);

  return (
    <div className="w-full bg-white">
      {/* ✅ SEO META (managed from admin dashboard) */}
      <SeoHead
        url={seoUrl}
        seo={seo}
        seoLoaded={seoLoaded}
        canonicalPath={location.pathname}
        defaults={{
          title: service.name,
          description: service.description || service.name,
        }}
      />

      {/* Fullscreen image gallery */}
      {lightboxIndex !== null && images.length > 0 && (
        <ImageLightbox images={images} initialIndex={lightboxIndex} onClose={closeLightbox} />
      )}

      <div className="container-x pb-16 pt-6 md:pb-24 md:pt-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <FiChevronRight className="text-slate-400" />
          <Link to="/service" className="hover:text-primary">
            Services
          </Link>
          <FiChevronRight className="text-slate-400" />
          <span className="text-ink">{service.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Main column */}
          <div className="min-w-0 lg:col-span-2">
            <h1 className="text-[30px] font-bold leading-[1.15] md:text-[40px]">
              {seo?.h1 || service.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <span>
                <span className="font-semibold text-ink">AED {service.price}</span>
              </span>
              {service.duration ? (
                <span className="inline-flex items-center gap-1.5">
                  <FiClock /> {service.duration}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <FiCheck className="text-green-600" /> Eco-friendly products
              </span>
            </div>

            {/* Gallery */}
            <div className="mt-7">
              <div className="group relative overflow-hidden rounded-xl">
                <SmartImage
                  src={mainImage?.url}
                  alt={mainImage?.alt || service.name}
                  eager
                  onClick={images.length ? () => openLightbox(0) : undefined}
                  className="aspect-[16/10] w-full object-cover"
                />
                {images.length > 0 && (
                  <button
                    type="button"
                    onClick={() => openLightbox(0)}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-ink shadow-card hover:bg-surface"
                  >
                    <FiMaximize2 /> {images.length > 1 ? `View all ${images.length} photos` : "View photo"}
                  </button>
                )}
              </div>
              {thumbs.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {thumbs.map((img, i) => (
                    <SmartImage
                      key={img.url + i}
                      src={img.url}
                      alt={img.alt}
                      onClick={() => openLightbox(i + 1)}
                      className="aspect-[4/3] w-full rounded-lg object-cover transition-opacity hover:opacity-85"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Description / SEO content */}
            <section className="mt-12 border-t border-line pt-10">
              <h2 className="mb-6 text-2xl font-bold">About this service</h2>
              <SeoBody
                url={seoUrl}
                fallbackBody={
                  descriptionIsHtml ? (
                    <div
                      className="seo-content"
                      dangerouslySetInnerHTML={{ __html: description }}
                    />
                  ) : (
                    <article className="seo-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{description}</ReactMarkdown>
                    </article>
                  )
                }
              />
            </section>
          </div>

          {/* Booking card */}
          <aside className="lg:col-span-1">
            <div className="rounded-xl border border-line bg-white p-6 shadow-raised lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold leading-snug">{service.name}</h2>

              <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-slate-500">Price</dt>
                  <dd className="text-xl font-bold text-ink">AED {service.price}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-semibold text-ink">{service.duration}</dd>
                </div>
              </dl>

              <button onClick={goToBooking} className="btn-primary mt-5 w-full">
                Book Now
              </button>
              <a
                {...whatsappProps}
                className="whatsapp-cta btn-outline mt-3 w-full"
              >
                <FaWhatsapp className="text-lg text-[#25D366]" /> Enquire on WhatsApp
              </a>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-600">
                {perks.map((label) => (
                  <li key={label} className="flex items-start gap-2.5">
                    <FiCheck className="mt-0.5 shrink-0 text-green-600" />
                    {label}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-line pt-5 text-sm text-slate-500">
                Questions?{" "}
                <a
                  {...phoneLinkProps(CTA_LOCATIONS.SERVICE_DETAIL)}
                  className="phone-cta inline-flex items-center gap-1 font-semibold text-primary hover:text-secondary"
                >
                  <FiPhoneCall /> +971 549 936911
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Sticky mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-line bg-white px-5 py-3 lg:hidden">
        <div>
          <p className="text-xs text-slate-500">{service.duration}</p>
          <p className="text-lg font-bold text-ink">AED {service.price}</p>
        </div>
        <button onClick={goToBooking} className="btn-primary mr-16 px-6">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default ServiceDetails;
