import { useEffect, useLayoutEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollTopButton from "./components/ScrollTopButton";
import AmbientMotion from "./components/AmbientMotion";
import PortfolioPage from "./pages/PortfolioPage";
import { scrollToSectionById } from "./utils/anchorScroll";

function App() {
  // index.html sets the initial class before paint; read it back so state matches.
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode); the theme still works for this visit.
    }
  }, [darkMode]);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    const forceTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    if (!window.location.hash || window.location.hash === "#hero") {
      forceTop();
      const rafId = window.requestAnimationFrame(forceTop);
      const timeoutId = window.setTimeout(forceTop, 120);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timeoutId);
        window.history.scrollRestoration = "auto";
      };
    }

    const hashId = window.location.hash.slice(1);
    // Sections below the hero load lazily, so wait for the target to exist,
    // then scroll once more after images and fonts have settled the layout.
    let rafId = 0;
    let settleId = 0;
    const startedAt = performance.now();
    const waitForTarget = () => {
      if (document.getElementById(hashId)) {
        scrollToSectionById(hashId, "auto");
        settleId = window.setTimeout(() => scrollToSectionById(hashId, "auto"), 250);
        return;
      }
      if (performance.now() - startedAt < 4000) {
        rafId = window.requestAnimationFrame(waitForTarget);
      }
    };
    rafId = window.requestAnimationFrame(waitForTarget);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
      window.history.scrollRestoration = "auto";
    };
  }, []);

  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted && (!window.location.hash || window.location.hash === "#hero")) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  return (
    // No page-wide fade-in: it hid the hero (the LCP element) until JS loaded.
    // The hero has its own entrance animation.
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-vintage-dark transition-colors dark:text-vintage-base">
      <div className="pointer-events-none fixed inset-0 z-10 opacity-[0.025] dark:opacity-[0.045] soft-grid" />
      <AmbientMotion />
      
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />
      <PortfolioPage />
      <ScrollTopButton />
    </div>
  );
}

export default App;
