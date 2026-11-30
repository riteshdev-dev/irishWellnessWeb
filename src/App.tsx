import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/layout/SiteLayout.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import {
  AboutPage,
  BlogDetailPage,
  BlogsPage,
  CampsPage,
  ContactPage,
  EventDetailPage,
  FaqPage,
  GalleryPage,
  LegalPage,
  NotFoundPage,
  ProgramDetailPage,
  ProgramsPage,
  ServiceDetailPage,
  ServicesPage,
  WorkshopsPage,
} from "./pages/ContentPages.tsx";

function CampDetail() {
  return <EventDetailPage kind="camp" />;
}
function WorkshopDetail() {
  return <EventDetailPage kind="workshop" />;
}
function PrivacyPage() {
  return <LegalPage slug="privacy" />;
}
function TermsPage() {
  return <LegalPage slug="terms" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/training-programs" element={<ProgramsPage />} />
          <Route path="/training-programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/training-camps" element={<CampsPage />} />
          <Route path="/training-camps/:slug" element={<CampDetail />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/workshops/:slug" element={<WorkshopDetail />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
