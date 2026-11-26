import { useEffect, useState } from "react";
import useSeo from "../../hooks/useSeo";
import SeoHead from "../../components/SeoHead";
import PageHero from "../../components/layout/PageHero";
import PageShell from "../../components/layout/PageShell";
import ImageLightbox from "../../components/ImageLightbox";
import Reveal from "../../components/motion/Reveal";

import gall1 from "../../assets_optimized/images/clean.webp";
import gall2 from "../../assets_optimized/images/about1.webp";
import gall3 from "../../assets_optimized/images/deepclean.webp";
import gall4 from "../../assets_optimized/images/abtimg.webp";
import gall5 from "../../assets_optimized/images/warehouse.webp";
import gall6 from "../../assets_optimized/images/office1clean.webp";
import gall7 from "../../assets_optimized/images/commercial1clean.webp";
import gall8 from "../../assets_optimized/images/floor.webp";
import gall9 from "../../assets_optimized/images/sofaclean.webp";

const items = [
  { url: gall1, alt: "Deep cleaning and cleaning services in Dubai", caption: "Deep Cleaning & Cleaning Services" },
  { url: gall2, alt: "Villa deep cleaning in Dubai", caption: "Villa Deep Cleaning" },
  { url: gall3, alt: "Deep cleaning services in Dubai", caption: "Deep Cleaning Services" },
  { url: gall4, alt: "Move in and move out deep cleaning in Dubai", caption: "Move In / Out Deep Cleaning" },
  { url: gall5, alt: "Warehouse deep cleaning in Dubai", caption: "Warehouse Deep Cleaning" },
  { url: gall6, alt: "Office deep cleaning in Dubai", caption: "Office Deep Cleaning" },
  { url: gall7, alt: "Commercial deep cleaning in Dubai", caption: "Commercial Deep Cleaning" },
  { url: gall8, alt: "Floor deep cleaning in Dubai", caption: "Floor Deep Cleaning" },
  { url: gall9, alt: "Sofa deep cleaning in Dubai", caption: "Sofa Deep Cleaning" },
];

const Gallery = () => {
  // ✅ Dynamic SEO Metadata (managed from admin dashboard)
  const seo = useSeo("/gallery");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* ✅ SEO Meta Tags (managed from admin dashboard) */}
      <SeoHead
        url="/gallery"
        canonicalPath="/gallery"
        defaults={{
          title: "Cleaning Services Gallery in Dubai | Cleansameday",
          description:
            "Browse our gallery of professional deep cleaning and cleaning services across Dubai by Cleansameday.",
          keywords: [],
        }}
      />

      {lightboxIndex !== null && (
        <ImageLightbox
          images={items}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      <PageShell>
        <PageHero
          title={seo?.h1 || "Gallery"}
          breadcrumb={{ label: "Gallery" }}
          subtitle="See the quality and care we bring to every home and office in Dubai."
        />

        <section className="section-padding">

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal key={item.caption} delay={(i % 3) * 90}>
                <figure>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="group relative block w-full overflow-hidden rounded-2xl bg-surface"
                    aria-label={`Open ${item.caption}`}
                  >
                    <img
                      src={item.url}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-primary/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="translate-y-3 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary transition-transform duration-500 group-hover:translate-y-0">
                        View photo
                      </span>
                    </span>
                  </button>
                  <figcaption className="mt-3 text-[15px] font-semibold text-ink">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </PageShell>
    </>
  );
};

export default Gallery;
