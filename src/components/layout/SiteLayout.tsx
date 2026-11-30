import { Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { websiteApi } from "../../api/client.ts";
import { useFetch } from "../../hooks/useFetch.ts";
import { asRecord } from "../../utils/copy.ts";
import { Footer } from "./Footer.tsx";
import { Navbar } from "./Navbar.tsx";
import { ScrollManager } from "./ScrollManager.tsx";

export function SiteLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const settingsQuery = useFetch("settings", () => websiteApi.settings());
  const settings = asRecord(settingsQuery.data);

  return (
    <div className="flex min-h-svh flex-col bg-paper text-ink">
      <ScrollManager />
      <Navbar settings={settings} />
      <main className="flex-1">
        <motion.div
          key={`${location.pathname}${location.search}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
