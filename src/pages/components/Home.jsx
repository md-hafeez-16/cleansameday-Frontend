import { useEffect, useMemo, useState } from "react";
import useSeo from "../../hooks/useSeo";
import SeoHead from "../../components/SeoHead";
import HomeSlider from "./HomeSlider";
import ServiceTicker from "./ServiceTicker";
import OurService from "./OurService";
import HowitWork from "./HowitWork";
import StatsBand from "./StatsBand";
import WhyChooseUs from "./WhyChooseUs";
import Testimonial from "./Testimonial";
import AreasStrip from "./AreasStrip";
import axios from "axios";

const API = "https://cleansameday.com:4000/api/service";

const Home = () => {
  const seo = useSeo("/");
  const [deep, setDeep] = useState([]);
  const [regular, setRegular] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");

  // 🔥 Count homepage visit
  useEffect(() => {
    const hitCounter = async () => {
      try {
        await axios.post("https://cleansameday.com:4000/api/visit/visit");
      } catch (error) {
        console.error("Visit counter error:", error);
      }
    };

    hitCounter();
  }, []);

  // Services: same two lists the navbar uses (deep cleaning + regular cleaning)
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const [deepRes, regularRes] = await Promise.all([
          axios.get(`${API}/getAllDeepCleaningServices`),
          axios.get(`${API}/getAllCleaningServices`),
        ]);
        setDeep(deepRes.data?.services || []);
        setRegular(regularRes.data?.services || []);
      } catch (err) {
        console.error("Error fetching services:", err);
        setServicesError("Failed to load services. Please try again.");
      } finally {
        setServicesLoading(false);
      }
    };
    fetchServices();
  }, []);

  const allServices = useMemo(() => {
    const seen = new Set();
    return [...deep, ...regular].filter((s) => (seen.has(s._id) ? false : seen.add(s._id)));
  }, [deep, regular]);

  // Scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* 🔥 Dynamic SEO Metadata (managed from admin dashboard) */}
      <SeoHead
        url="/"
        canonicalPath="/"
        defaults={{
          title: "Cleansameday",
          description: "Cleaning services in Dubai.",
          keywords: [],
        }}
      />

      <div className="w-full bg-white">
        {/* The page's single <h1> lives inside the hero */}
        <HomeSlider
          title={seo?.h1 || "Professional Cleaning Services in Dubai"}
          services={allServices}
        />
        <ServiceTicker services={allServices} />
        <OurService
          deep={deep}
          regular={regular}
          loading={servicesLoading}
          error={servicesError}
        />
        <HowitWork />
        <StatsBand serviceCount={allServices.length} />
        <WhyChooseUs />
        <Testimonial />
        <AreasStrip />
      </div>
    </>
  );
};

export default Home;
