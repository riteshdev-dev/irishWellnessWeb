import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

function scrollKey(key: string) {
  return `iris-scroll:${key}`;
}

export function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    if (navigationType === "POP") {
      const y = Number(sessionStorage.getItem(scrollKey(location.key)) || 0);
      requestAnimationFrame(() => {
        window.scrollTo({ top: Number.isFinite(y) ? y : 0, left: 0, behavior: "instant" });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.hash, location.key, location.pathname, location.search, navigationType]);

  useEffect(() => {
    const onScroll = () => {
      sessionStorage.setItem(scrollKey(location.key), String(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.key]);

  return null;
}
