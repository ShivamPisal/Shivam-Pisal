import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "../data/portfolioData";
import { scrollToSectionById } from "../utils/anchorScroll";
import { smoothEase } from "../utils/motion";

const sectionLinks = navLinks.filter((link) => link.id !== "hero");

function Navbar({ darkMode, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    window.history.pushState(null, "", id === "hero" ? window.location.pathname : `#${id}`);
    setMenuOpen(false);
    if (id === "hero") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      setActiveSection("hero");
      return;
    }
    scrollToSectionById(id, "smooth");
  };

  // Track which section is under the top third of the viewport.
  useEffect(() => {
    const ids = navLinks.map((link) => link.id);
    let ticking = false;

    const update = () => {
      setScrolled(window.scrollY > 8);
      const anchor = window.innerHeight * 0.3;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= anchor) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 16) {
        current = ids[ids.length - 1];
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Full-screen mobile menu: lock page scroll and close on Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const themeLabel = darkMode ? "Switch to light theme" : "Switch to dark theme";

  return (
    <>
      <header
        data-site-header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-line bg-bg/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12"
        >
          <a
            href="#hero"
            onClick={(event) => handleNavClick(event, "hero")}
            className="text-base font-semibold tracking-tight"
          >
            Shivam Pisal<span className="text-brand">.</span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {sectionLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active ? "location" : undefined}
                    onClick={(event) => handleNavClick(event, link.id)}
                    className={`link-underline py-1 text-sm transition-colors ${
                      active ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/6 hover:text-fg"
            >
              {darkMode ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-fg/6 md:hidden"
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Sibling of <header>, not a child: the header's backdrop-blur would make it the
        containing block for this fixed overlay and clip it to 64px. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg px-5 pb-10 pt-6 sm:px-8 md:hidden"
          >
            <ul className="flex flex-col">
              {sectionLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04, ease: smoothEase }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${link.id}`}
                    aria-current={activeSection === link.id ? "location" : undefined}
                    onClick={(event) => handleNavClick(event, link.id)}
                    className="flex items-baseline justify-between py-4 text-4xl font-semibold tracking-headline"
                  >
                    {link.label}
                    <span className="label text-muted tabular-nums">0{index + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
