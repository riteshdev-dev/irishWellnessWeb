import { Menu, X } from "lucide-react";
import { memo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { certificationUrl, mediaUrl } from "../../config/env.ts";
import { publicCopy } from "../../utils/copy.ts";
import { Container } from "../ui/Ui.tsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/training-programs", label: "Training Programs" },
  { to: "/training-camps", label: "Training Camps" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact Us" },
];

export const Navbar = memo(function Navbar({ settings }: { settings?: Record<string, unknown> }) {
  const [open, setOpen] = useState(false);
  const name = publicCopy(settings?.websiteName, "IRISH Wellness");
  const logo = mediaUrl(typeof settings?.logo === "string" ? settings.logo : "");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-[68px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-ink" onClick={() => setOpen(false)}>
          {logo ? <img src={logo} alt="" className="h-8 w-auto" width={120} height={32} /> : null}
          <span className="text-[16px] font-extrabold tracking-[-0.02em]">{name}</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-[14px] font-semibold ${isActive ? "text-sage" : "text-muted hover:text-ink"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={certificationUrl("/")}
            className="inline-flex h-9 items-center rounded-[9px] bg-[#18583f] px-3.5 text-[14px] font-bold text-white hover:bg-[#104730]"
          >
            Certification
          </a>
        </nav>
        <button type="button" className="rounded-md p-2 text-ink lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>
      {open ? (
        <div className="border-b border-line bg-white lg:hidden">
          <Container>
            <nav className="space-y-1 py-3" aria-label="Mobile">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 text-[14px] font-semibold ${isActive ? "text-sage" : "text-ink"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a href={certificationUrl("/")} className="mt-2 inline-flex h-9 items-center rounded-[9px] bg-[#18583f] px-3.5 text-[14px] font-bold text-white">
                Certification
              </a>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
});
