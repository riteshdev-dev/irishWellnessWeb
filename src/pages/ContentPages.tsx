import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { websiteApi } from "../api/client.ts";
import { Seo } from "../components/common/Seo.tsx";
import {
  BlogCard,
  Button,
  EmptyState,
  ErrorState,
  EventCard,
  FAQAccordion,
  LoadingSkeleton,
  PageHeader,
  SafeImage,
  Section,
  ServiceCard,
  TrainingProgramCard,
} from "../components/ui/Ui.tsx";
import { certificationUrl } from "../config/env.ts";
import { useFetch } from "../hooks/useFetch.ts";
import { asList, asRecord, publicCopy } from "../utils/copy.ts";
import { Award, BookOpen, GraduationCap, HeartPulse, Leaf, Sparkles } from "lucide-react";
const heroFallback = "/images/hero-wellness.jpg";

const serviceIcons = [Leaf, HeartPulse, Award, GraduationCap, Sparkles, BookOpen];

function PageShell({
  title,
  description,
  seoTitle,
  loading,
  error,
  children,
  skeleton = "cards",
}: {
  title: string;
  description?: string;
  seoTitle?: string;
  loading: boolean;
  error: string;
  children: ReactNode;
  skeleton?: "cards" | "detail";
}) {
  if (loading) return <LoadingSkeleton variant={skeleton} />;
  return (
    <>
      <Seo title={seoTitle ?? `${title} | IRISH Wellness`} description={description} />
      <PageHeader title={title} description={description} />
      <Section>
        {error ? <ErrorState message={error} /> : children}
      </Section>
    </>
  );
}

export function AboutPage() {
  const { data, error, loading } = useFetch("about", () => websiteApi.about());
  if (loading) return <LoadingSkeleton variant="cards" />;
  const page = asRecord(data);
  const introduction = publicCopy(
    page.introduction,
    "IRISH Wellness provides wellness education, professional training, and therapist certification.",
  );
  const introParagraphs = introduction.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const image = publicCopy(page.image);
  const values = asList(page.values).filter((item) => publicCopy(item.title));

  return (
    <>
      <Seo title="About Us | IRISH Wellness" description={introduction} />
      {error ? (
        <>
          <PageHeader title="About Us" description={introduction} />
          <Section>
            <ErrorState message={error} />
          </Section>
        </>
      ) : (
        <>
          <Section className="border-b border-line bg-white !pt-5 !pb-8 md:!pt-6 md:!pb-10">
            <div className={image ? "grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14" : "max-w-3xl"}>
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">IRISH Wellness</p>
                <h1 className="mt-2 text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink md:text-[38px]">
                  About Us
                </h1>
                <div className="mt-3 h-[3px] w-12 rounded-full bg-[#cbb17b]" />
                <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#3f584d]">
                  {introParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to="/training-programs">Explore Programs</Button>
                  <Button to="/contact" variant="secondary">Contact Us</Button>
                </div>
              </div>
              {image ? (
                <div className="w-full overflow-hidden rounded-[18px] border border-line bg-paper p-2 shadow-[0_14px_36px_rgba(23,62,46,0.08)]">
                  <SafeImage
                    src={image}
                    alt="IRISH Wellness"
                    className="block h-auto w-full rounded-[12px] object-contain"
                    fallback={heroFallback}
                    eager
                  />
                </div>
              ) : null}
            </div>
          </Section>
          <Section>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-[15px] border border-line border-t-[3px] border-t-sage bg-white p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">Purpose</p>
                <h2 className="mt-1 text-[20px] font-extrabold text-ink">Mission</h2>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#455e53]">
                  {publicCopy(page.mission, "Support professional development through structured training and course-completion certificates.")}
                </p>
              </article>
              <article className="rounded-[15px] border border-line border-t-[3px] border-t-[#cbb17b] bg-white p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-gold">Direction</p>
                <h2 className="mt-1 text-[20px] font-extrabold text-ink">Vision</h2>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#455e53]">
                  {publicCopy(page.vision, "A professional pathway for wellness practitioners seeking education and certification.")}
                </p>
              </article>
            </div>
            {publicCopy(page.history) ? (
              <article className="mt-6 rounded-[15px] border border-line bg-white p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">Background</p>
                <h2 className="mt-1 text-[20px] font-extrabold text-ink">History</h2>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#455e53] whitespace-pre-wrap">{publicCopy(page.history)}</p>
              </article>
            ) : null}
            {values.length ? (
              <div className="mt-10">
                <div className="mb-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">Our Principles</p>
                  <h2 className="mt-1 text-[22px] font-extrabold tracking-[-0.03em] text-ink">Core Values</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {values.map((item) => (
                    <article key={String(item.title)} className="rounded-[15px] border border-line bg-white p-5">
                      <h3 className="text-[16px] font-extrabold text-ink">{publicCopy(item.title)}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#455e53]">{publicCopy(item.description)}</p>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}
          </Section>
        </>
      )}
    </>
  );
}

export function ServicesPage() {
  const { data, error, loading } = useFetch("services", () => websiteApi.services());
  const items = data?.items ?? [];
  return (
    <PageShell title="Services" description="Wellness education and professional training." loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="No services yet" text="Published services will appear here." /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return <ServiceCard key={String(item.slug)} item={item} icon={<Icon className="h-4 w-4" />} />;
          })}
        </div>
      )}
    </PageShell>
  );
}

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const { data, error, loading } = useFetch(`service-${slug}`, () => websiteApi.service(slug));
  if (loading) return <LoadingSkeleton variant="detail" />;
  if (error) return <Section><ErrorState message={error} /></Section>;
  if (!data) return <Section><EmptyState title="Service not found" text="This service is not available." /></Section>;
  return (
    <>
      <Seo title={`${publicCopy(data.title)} | IRISH Wellness`} description={publicCopy(data.shortDescription)} />
      <PageHeader title={publicCopy(data.title)} description={publicCopy(data.shortDescription)} />
      <Section>
        {publicCopy(data.image) ? <SafeImage src={publicCopy(data.image)} alt="" className="mb-6 h-56 w-full rounded-[16px] object-cover" eager width={1200} height={224} /> : null}
        <div className="prose-iris max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(data.detailedDescription) }} />
        <Button to="/services" variant="secondary" className="mt-6">Back to services</Button>
      </Section>
    </>
  );
}

export function ProgramsPage() {
  const { data, error, loading } = useFetch("programs", () => websiteApi.programs());
  const items = data?.items ?? [];
  return (
    <PageShell title="Training Programs" description="Published professional training programs." loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="No programs yet" text="Published programs will appear here." /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <TrainingProgramCard key={String(item.slug)} item={item} />)}
        </div>
      )}
    </PageShell>
  );
}

export function ProgramDetailPage() {
  const { slug = "" } = useParams();
  const { data, error, loading } = useFetch(`program-${slug}`, () => websiteApi.program(slug));
  if (loading) return <LoadingSkeleton variant="detail" />;
  if (error) return <Section><ErrorState message={error} /></Section>;
  if (!data) return <Section><EmptyState title="Program not found" text="This program is not available." /></Section>;
  return (
    <>
      <Seo title={`${publicCopy(data.title)} | IRISH Wellness`} description={publicCopy(data.shortDescription)} />
      <PageHeader title={publicCopy(data.title)} description={publicCopy(data.shortDescription)} />
      <Section>
        {publicCopy(data.coverImage) ? <SafeImage src={publicCopy(data.coverImage)} alt="" className="mb-6 h-56 w-full rounded-[16px] object-cover" eager width={1200} height={224} /> : null}
        <dl className="mb-6 grid gap-3 sm:grid-cols-2 text-[14px]">
          {publicCopy(data.duration) ? <div><dt className="text-[12px] font-bold text-kicker">Duration</dt><dd>{publicCopy(data.duration)}</dd></div> : null}
          {publicCopy(data.trainingMode) ? <div><dt className="text-[12px] font-bold text-kicker">Mode</dt><dd>{publicCopy(data.trainingMode)}</dd></div> : null}
          {publicCopy(data.eligibility) ? <div><dt className="text-[12px] font-bold text-kicker">Eligibility</dt><dd>{publicCopy(data.eligibility)}</dd></div> : null}
          {publicCopy(data.fee) ? <div><dt className="text-[12px] font-bold text-kicker">Fee</dt><dd>{publicCopy(data.fee)}</dd></div> : null}
        </dl>
        <div className="prose-iris max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(data.detailedDescription) }} />
        {publicCopy(data.learningObjectives) ? <div className="prose-iris mt-4 max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(data.learningObjectives) }} /> : null}
        <div className="mt-6 flex flex-wrap gap-2">
          {data.courseId ? <Button href={certificationUrl("/")}>Certification portal</Button> : null}
          <Button to="/training-programs" variant="secondary">All programs</Button>
        </div>
      </Section>
    </>
  );
}

function EventsList({ kind, title, pathPrefix }: { kind: "camp" | "workshop"; title: string; pathPrefix: string }) {
  const { data, error, loading } = useFetch(kind, () => websiteApi.events(kind));
  const items = data?.items ?? [];
  return (
    <PageShell title={title} description={`Upcoming published ${kind === "camp" ? "training camps" : "workshops"}.`} loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="Nothing scheduled" text="Check back when new dates are published." /> : (
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => <EventCard key={String(item.slug)} item={item} base={pathPrefix} />)}
        </div>
      )}
    </PageShell>
  );
}

export function CampsPage() {
  return <EventsList kind="camp" title="Training Camps" pathPrefix="/training-camps" />;
}

export function WorkshopsPage() {
  return <EventsList kind="workshop" title="Workshops" pathPrefix="/workshops" />;
}

export function EventDetailPage({ kind }: { kind: "camp" | "workshop" }) {
  const { slug = "" } = useParams();
  const { data, error, loading } = useFetch(`event-${slug}`, () => websiteApi.event(slug));
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", notes: "", consent: false, website: "" });
  if (loading) return <LoadingSkeleton variant="detail" />;
  if (error) return <Section><ErrorState message={error} /></Section>;
  if (!data) return <Section><EmptyState title="Event not found" text="This event is not available." /></Section>;
  const eventId = String(data.id);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      await websiteApi.register(eventId, form);
      setStatus("Registration submitted.");
    } catch (caught) {
      setStatus(caught instanceof Error ? caught.message : "Registration failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Seo title={`${publicCopy(data.title)} | IRISH Wellness`} />
      <PageHeader title={publicCopy(data.title)} description={kind === "workshop" ? "Workshop" : "Training camp"} />
      <Section>
        {publicCopy(data.coverImage) ? <SafeImage src={publicCopy(data.coverImage)} alt="" className="mb-6 h-56 w-full rounded-[16px] object-cover" eager width={1200} height={224} /> : null}
        <div className="prose-iris max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(data.description) }} />
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 text-[14px]">
          <div><dt className="text-[12px] font-bold text-kicker">Dates</dt><dd>{data.startAt ? String(data.startAt).slice(0, 10) : "—"}{data.endAt ? ` to ${String(data.endAt).slice(0, 10)}` : ""}</dd></div>
          {publicCopy(data.location) ? <div><dt className="text-[12px] font-bold text-kicker">Location</dt><dd>{publicCopy(data.location)}</dd></div> : null}
          {publicCopy(data.trainingMode) ? <div><dt className="text-[12px] font-bold text-kicker">Mode</dt><dd>{publicCopy(data.trainingMode)}</dd></div> : null}
        </dl>
        {data.acceptsRegistration ? (
          <form className="mt-8 max-w-lg space-y-3" onSubmit={(event) => void submit(event)}>
            <h2 className="text-[18px] font-extrabold">Register</h2>
            <input className="hidden" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <label className="block text-[13px] font-bold">Full name<input required className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Email<input required type="email" className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Phone<input className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Notes<textarea className="mt-1 w-full rounded-[9px] border border-line px-3 py-2 font-normal" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} /> I agree this enquiry may be stored for follow-up.</label>
            <Button type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit registration"}</Button>
            {status ? <p className="text-[13px]">{status}</p> : null}
          </form>
        ) : <Button to="/contact" className="mt-6">Make an enquiry</Button>}
      </Section>
    </>
  );
}

export function BlogsPage() {
  const { data, error, loading } = useFetch("blogs", () => websiteApi.blogs());
  const items = data?.items ?? [];
  return (
    <PageShell title="Blogs" description="Published articles from IRISH Wellness." loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="No articles yet" text="Published blogs will appear here." /> : (
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => <BlogCard key={String(item.slug)} item={item} />)}
        </div>
      )}
    </PageShell>
  );
}

export function BlogDetailPage() {
  const { slug = "" } = useParams();
  const { data, error, loading } = useFetch(`blog-${slug}`, () => websiteApi.blog(slug));
  if (loading) return <LoadingSkeleton variant="detail" />;
  if (error) return <Section><ErrorState message={error} /></Section>;
  if (!data) return <Section><EmptyState title="Article not found" text="This article is not available." /></Section>;
  return (
    <>
      <Seo title={publicCopy(data.seoTitle || data.title)} description={publicCopy(data.seoDescription || data.shortDescription)} />
      <PageHeader title={publicCopy(data.title)} description={[publicCopy(data.authorDisplayName), data.publishedAt ? String(data.publishedAt).slice(0, 10) : ""].filter(Boolean).join(" · ")} />
      <Section>
        {publicCopy(data.coverImage) ? <SafeImage src={publicCopy(data.coverImage)} alt="" className="mb-6 h-56 w-full rounded-[16px] object-cover" eager width={1200} height={224} /> : null}
        <div className="prose-iris max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(data.content) }} />
      </Section>
    </>
  );
}

export function GalleryPage() {
  const { data, error, loading } = useFetch("gallery", () => websiteApi.gallery());
  const [active, setActive] = useState<Record<string, unknown> | null>(null);
  const items = data?.items ?? [];
  return (
    <PageShell title="Gallery" description="Published training and wellness images." loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="No images yet" text="Published gallery images will appear here." /> : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((item, index) => (
            <button key={index} type="button" onClick={() => setActive(item)}>
              <SafeImage src={publicCopy(item.image)} alt={publicCopy(item.altText || item.title, "")} className="h-36 w-full rounded-[12px] object-cover" />
            </button>
          ))}
        </div>
      )}
      {active ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-6" role="dialog" onClick={() => setActive(null)}>
          <SafeImage src={publicCopy(active.image)} alt={publicCopy(active.altText || active.title, "")} className="max-h-[80vh] max-w-full rounded-xl" />
        </div>
      ) : null}
    </PageShell>
  );
}

export function FaqPage() {
  const { data, error, loading } = useFetch("faqs", () => websiteApi.faqs());
  const items = data?.items ?? [];
  return (
    <PageShell title="FAQ" description="Answers about training and certification." loading={loading} error={error}>
      {items.length === 0 && !error ? <EmptyState title="No questions yet" text="Published FAQs will appear here." /> : <FAQAccordion items={items} />}
    </PageShell>
  );
}

export function LegalPage({ slug }: { slug: "privacy" | "terms" }) {
  const { data, error, loading } = useFetch(`legal-${slug}`, () => websiteApi.legal(slug));
  const page = asRecord(data);
  return (
    <PageShell title={publicCopy(page.title, slug === "privacy" ? "Privacy Policy" : "Terms and Conditions")} seoTitle={publicCopy(page.seoTitle || page.title)} description={publicCopy(page.seoDescription)} loading={loading} error={error} skeleton="detail">
      <p className="mb-4 text-[13px] text-muted">{page.updatedAt ? `Last updated ${String(page.updatedAt).slice(0, 10)}` : ""}</p>
      <div className="prose-iris max-w-3xl text-[14px] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(page.body) }} />
    </PageShell>
  );
}

export function ContactPage() {
  const settings = useFetch("settings", () => websiteApi.settings());
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", subject: "", message: "", consent: false, website: "" });
  const info = asRecord(settings.data);
  const social = useMemo(() => (info.social as Record<string, string> | undefined) ?? {}, [info]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      await websiteApi.contact(form);
      setStatus("Your enquiry has been sent.");
      setForm({ fullName: "", email: "", phone: "", subject: "", message: "", consent: false, website: "" });
    } catch (caught) {
      setStatus(caught instanceof Error ? caught.message : "Submission failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Seo title="Contact Us | IRISH Wellness" description="Enquire about training and certification." />
      <PageHeader title="Contact Us" description="Ask about programs, camps, workshops, or certification." />
      <Section>
        {settings.error ? <ErrorState message={settings.error} /> : null}
        <div className="grid gap-8 md:grid-cols-2">
          <form className="space-y-3" onSubmit={(event) => void submit(event)}>
            <input className="hidden" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <label className="block text-[13px] font-bold">Full name<input required className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Email<input required type="email" className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Phone<input className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Subject<input required className="mt-1 h-10 w-full rounded-[9px] border border-line px-3 font-normal" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
            <label className="block text-[13px] font-bold">Message<textarea required minLength={10} className="mt-1 w-full rounded-[9px] border border-line px-3 py-2 font-normal" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
            <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} /> I agree this enquiry may be stored for follow-up.</label>
            <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Send enquiry"}</Button>
            {status ? <p className="text-[13px]">{status}</p> : null}
          </form>
          <div className="rounded-[15px] border border-line bg-white p-5 text-[14px] text-muted">
            {publicCopy(info.email) ? <p>{publicCopy(info.email)}</p> : null}
            {publicCopy(info.phone) ? <p className="mt-2">{publicCopy(info.phone)}</p> : null}
            {publicCopy(info.address) ? <p className="mt-2">{publicCopy(info.address)}</p> : null}
            {publicCopy(info.businessHours) ? <p className="mt-2">{publicCopy(info.businessHours)}</p> : null}
            <div className="mt-4 flex gap-3 text-sage">
              {social.facebook ? <a href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a> : null}
              {social.instagram ? <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> : null}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | IRISH Wellness" />
      <Section>
        <EmptyState title="Page not found" text="The page you requested does not exist." />
        <p className="mt-4 text-center"><Link to="/" className="text-[14px] font-bold text-sage">Return home</Link></p>
      </Section>
    </>
  );
}
