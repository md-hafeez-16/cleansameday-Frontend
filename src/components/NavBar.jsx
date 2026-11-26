/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiChevronDown, FiChevronRight, FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/images/Samedayfinal.png";

const ServiceList = ({ items, onSelect }) => (
  <ul className="no-scrollbar max-h-[300px] overflow-y-auto">
    {items.map((service) => (
      <li key={service._id}>
        <button
          type="button"
          onClick={() => onSelect(service.slug)}
          className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-surface hover:text-primary"
        >
          {service.name}
        </button>
      </li>
    ))}
  </ul>
);

const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [deepCleaningServices, setDeepCleaningServices] = useState([]);
  const [cleaningServices, setCleaningServices] = useState([]);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Fetch services data
  useEffect(() => {
    const fetchDeepCleaningServices = async () => {
      try {
        const response = await axios.get(
          "https://cleansameday.com:4000/api/service/getAllDeepCleaningServices"
        );
        if (response.data && response.data.services) {
          setDeepCleaningServices(response.data.services);
        }
      } catch (error) {
        console.error("Error fetching deep cleaning services:", error);
      }
    };

    const fetchCleaningServices = async () => {
      try {
        const response = await axios.get(
          "https://cleansameday.com:4000/api/service/getAllCleaningServices"
        );
        if (response.data && response.data.services) {
          setCleaningServices(response.data.services);
        }
      } catch (error) {
        console.error("Error fetching cleaning services:", error);
      }
    };

    fetchDeepCleaningServices();
    fetchCleaningServices();
  }, []);

  // Shadow + tighter bar once the page scrolls (state flips only at the threshold)
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
    setMobileServicesOpen(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".menu-container")) {
        closeMenu();
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const isActivePath = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  // ✅ SEO SLUG NAVIGATION
  const handleServiceClick = (serviceSlug) => {
    closeMenu();
    navigate(`/${serviceSlug}`);
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/about-us", label: "About" },
    { services: true },
    { to: "/gallery", label: "Gallery" },
    { to: "/blog", label: "Blog" },
    { to: "/contact-us", label: "Contact Us" },
  ];

  const linkClass = (active) =>
    `flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition-colors ${
      active ? "text-primary" : "text-slate-700 hover:text-primary"
    }`;

  const groups = [
    {
      key: "deep",
      label: "Deep Cleaning",
      to: "/deep-cleaning-services-in-dubai",
      all: "View all deep cleaning",
      items: deepCleaningServices,
    },
    {
      key: "cleaning",
      label: "Cleaning Services",
      to: "/service",
      all: "View all services",
      items: cleaningServices,
    },
  ];

  return (
    <nav
      className={`sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-transparent shadow-[0_8px_24px_-12px_rgba(20,20,43,0.18)]" : "border-line"
      }`}
    >
      <div
        className={`container-x menu-container flex flex-wrap items-center justify-between transition-[padding] duration-300 ${
          scrolled ? "py-2" : "py-3.5"
        }`}
      >
        {/* LOGO */}
        <Link to="/" className="flex items-center" aria-label="Clean Same Day home">
          <img src={logo} alt="Clean Same Day" className="h-10 w-auto object-contain md:h-12" />
        </Link>

        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/navbooking" className="btn-primary !px-4 !py-2 text-sm">
            Book now
          </Link>
          {/* MOBILE MENU BUTTON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMenu();
            }}
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close main menu" : "Open main menu"}
          >
            {isMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>

        {/* MENU */}
        <div
          className={`${isMenuOpen ? "block" : "hidden"} w-full lg:flex lg:w-auto lg:items-center lg:gap-6`}
        >
          <ul className="mt-3 flex flex-col border-t border-line pt-3 lg:mt-0 lg:flex-row lg:items-center lg:border-0 lg:pt-0">
            {links.map((item) =>
              item.services ? (
                /* SERVICES MENU */
                <li
                  key="services"
                  className="relative"
                  onMouseEnter={() => canHover() && setIsDropdownOpen(true)}
                  onMouseLeave={() => canHover() && setIsDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={toggleDropdown}
                    className={`${linkClass(isDropdownOpen)} w-full justify-between lg:w-auto`}
                    aria-expanded={isDropdownOpen}
                  >
                    Services
                    <FiChevronDown
                      className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Desktop dropdown */}
                  {isDropdownOpen && (
                    <div className="absolute left-1/2 top-full z-50 hidden -translate-x-1/2 pt-3 lg:block">
                      <div className="animate-fade-in w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line bg-white shadow-raised">
                        <div className="grid grid-cols-2 divide-x divide-line">
                          {groups.map((group) => (
                            <div key={group.key} className="p-4">
                              <Link
                                to={group.to}
                                onClick={closeMenu}
                                className="mb-2 flex items-center justify-between rounded-md px-3 py-2 text-sm font-semibold text-ink hover:bg-surface"
                              >
                                {group.label}
                                <FiChevronRight className="text-slate-400" />
                              </Link>
                              <ServiceList items={group.items} onSelect={handleServiceClick} />
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-line bg-surface px-6 py-3 text-sm">
                          <Link to="/navbooking" onClick={closeMenu} className="link-arrow">
                            Book a cleaning service <FiArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mobile accordion */}
                  {isDropdownOpen && (
                    <div className="mb-2 ml-3 border-l border-line pl-2 lg:hidden">
                      {groups.map((group) => (
                        <div key={group.key}>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((prev) => (prev === group.key ? null : group.key))
                            }
                            className="flex w-full items-center justify-between px-3 py-2 text-left text-[15px] font-medium text-ink"
                          >
                            {group.label}
                            <FiChevronDown
                              className={`text-slate-400 transition-transform ${
                                mobileServicesOpen === group.key ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <div className="accordion-panel" data-open={mobileServicesOpen === group.key}>
                            <div>
                              <ul className="max-h-64 overflow-y-auto pb-2">
                                <li>
                                  <Link
                                    to={group.to}
                                    onClick={closeMenu}
                                    className="block px-3 py-2 text-sm font-semibold text-primary"
                                  >
                                    {group.all}
                                  </Link>
                                </li>
                                {group.items.map((service) => (
                                  <li key={service._id}>
                                    <button
                                      type="button"
                                      onClick={() => handleServiceClick(service.slug)}
                                      className="w-full px-3 py-2 text-left text-sm text-slate-600"
                                    >
                                      {service.name}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    className={linkClass(isActivePath(item.to))}
                    aria-current={isActivePath(item.to) ? "page" : undefined}
                  >
                    <span className="link-underline pb-0.5">{item.label}</span>
                  </Link>
                </li>
              )
            )}
          </ul>

          <Link
            to="/navbooking"
            onClick={closeMenu}
            className="btn-primary mb-2 mt-3 w-full lg:mb-0 lg:mt-0 lg:w-auto"
          >
            Book now <FiArrowRight className="btn-arrow" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
