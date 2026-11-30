import { Link } from "react-router-dom";
import { certificationUrl, mediaUrl } from "../../config/env.ts";
import { publicCopy } from "../../utils/copy.ts";
import { Container } from "../ui/Ui.tsx";

export function Footer({ settings }: { settings?: Record<string, unknown> }) {
  const name = publicCopy(settings?.websiteName, "IRISH Wellness");
  const social = (settings?.social as Record<string, string> | undefined) ?? {};
  const year = new Date().getFullYear();
  const email = publicCopy(settings?.email);
  const phone = publicCopy(settings?.phone);
  const address = publicCopy(settings?.address);
  const logo = mediaUrl(typeof settings?.logo === "string" ? settings.logo : "");

  return (
    <footer className="border-t border-line bg-sage-deep text-[#f4efe6]">
      <Container className="grid gap-8 py-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            {logo ? <img src={logo} alt="" className="h-7 w-auto" width={112} height={28} /> : null}
            <p className="text-[16px] font-extrabold">{name}</p>
          </div>
          <p className="mt-3 text-[13px] leading-[1.6] text-white/75">
            {publicCopy(settings?.footerDescription, "Wellness education, professional training, and therapist certification.")}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">Explore</p>
          <ul className="mt-3 space-y-1.5 text-[13px]">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/training-programs">Training Programs</Link></li>
            <li><Link to="/training-camps">Training Camps</Link></li>
            <li><Link to="/workshops">Workshops</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">Resources</p>
          <ul className="mt-3 space-y-1.5 text-[13px]">
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><a href={certificationUrl("/")}>Certification Portal</a></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">Contact</p>
          <div className="mt-3 space-y-1 text-[13px] text-white/80">
            {email ? <p>{email}</p> : null}
            {phone ? <p>{phone}</p> : null}
            {address ? <p>{address}</p> : null}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[13px]">
            {social.facebook ? <a href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a> : null}
            {social.instagram ? <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> : null}
            {social.linkedin ? <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> : null}
            {social.youtube ? <a href={social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a> : null}
          </div>
          <div className="mt-3 space-y-1 text-[13px]">
            <Link to="/privacy" className="block">Privacy Policy</Link>
            <Link to="/terms" className="block">Terms and Conditions</Link>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-3">
          <p className="text-[12px] text-white/65">
            © {year} {publicCopy(settings?.copyrightText, "IRISH Wellness. All rights reserved.")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
