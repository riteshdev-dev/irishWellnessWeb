import {
  Award,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { websiteApi } from "../api/client.ts";
import { Seo } from "../components/common/Seo.tsx";
import {
  BlogCard,
  Button,
  ContactCTA,
  ErrorState,
  FAQAccordion,
  FeatureItem,
  LoadingSkeleton,
  SafeImage,
  Section,
  SectionHeader,
  ServiceCard,
  TrainingProgramCard,
} from "../components/ui/Ui.tsx";
import { certificationUrl } from "../config/env.ts";
import { useFetch } from "../hooks/useFetch.ts";
import { asList, asRecord, publicCopy } from "../utils/copy.ts";

const heroFallback = "/images/hero-wellness.jpg";

function visible(map: Record<string, unknown> | undefined, key: string) {
  if (!map) return true;
  return map[key] !== false;
}

const serviceIcons = [Leaf, HeartPulse, Award, GraduationCap, Sparkles, BookOpen];
const whyIcons = [BookOpen, GraduationCap, Sparkles, ClipboardCheck, Award, ShieldCheck];

export function HomePage() {
  const { data, error, loading } = useFetch("home", () => websiteApi.home());
  if (loading) return <LoadingSkeleton variant="home" />;
  if (error) {
    return (
      <Section>
        <ErrorState message={error} />
      </Section>
    );
  }
  if (!data) {
    return (
      <Section>
        <ErrorState message="Homepage content is not available." />
      </Section>
    );
  }

  const settings = asRecord(data.settings);
  const home = asRecord(data.home);
  const aboutPage = asRecord(data.about);
  const hero = asRecord(home.hero);
  const aboutBlock = asRecord(home.about);
  const why = asRecord(home.whyChoose);
  const cta = asRecord(home.contactCta);
  const vis = asRecord(home.sectionVisibility);
  const services = asList(data.services);
  const programs = asList(data.programs).slice(0, 4);
  const events = asList(data.events);
  const camps = events.filter((item) => item.eventKind !== "workshop").slice(0, 3);
  const workshops = events.filter((item) => item.eventKind === "workshop").slice(0, 3);
  const testimonials = asList(data.testimonials).slice(0, 3);
  const blogs = asList(data.blogs).slice(0, 3);
  const gallery = asList(data.gallery).slice(0, 6);
  const faqs = asList(data.faqs).slice(0, 5);
  const whyItems = asList(why.items);
  const aboutText = publicCopy(
    aboutBlock.summary || aboutPage.introduction,
    "IRISH Wellness provides wellness education, professional training, and therapist certification.",
  );
  const highlights = asList(aboutPage.values)
    .map((item) => publicCopy(item.title))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <>
      <Seo title={publicCopy(settings.seoTitle, "IRISH Wellness")} description={publicCopy(settings.seoDescription)} />

      {visible(vis, "hero") ? (
        <Section className="bg-white">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">IRISH Wellness</p>
              <h1 className="mt-2 text-[32px] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink md:text-[40px]">
                {publicCopy(hero.heading, "Empowering Wellness Professionals. Transforming Lives.")}
              </h1>
              <p className="mt-3 max-w-[42rem] text-[15px] leading-[1.55] text-muted">
                {publicCopy(hero.description, "Professional learning in wellness education, spa therapist training, and certification.")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button to="/training-programs">{publicCopy(hero.exploreLabel, "Explore Our Programs")}</Button>
                <Button href={certificationUrl("/signup")} variant="secondary">{publicCopy(hero.certifyLabel, "Get Certified")}</Button>
              </div>
            </div>
            <SafeImage
              src={publicCopy(hero.image) || heroFallback}
              alt="Wellness education and professional training"
              className="h-[240px] w-full rounded-[16px] object-cover md:h-[320px]"
              fallback={heroFallback}
              eager
              width={720}
              height={320}
            />
          </div>
        </Section>
      ) : null}

      {visible(vis, "about") ? (
        <Section>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <SafeImage
              src={publicCopy(aboutBlock.image || aboutPage.image)}
              alt=""
              className="h-[240px] w-full rounded-[16px] object-cover"
              fallback={heroFallback}
              eager
              width={720}
              height={240}
            />
            <div>
              <SectionHeader kicker="About us" title="Professional wellness education" />
              <p className="text-[14px] leading-[1.55] text-muted">{aboutText}</p>
              {highlights.length ? (
                <ul className="mt-4 space-y-1.5 text-[13px] font-semibold text-ink">
                  {highlights.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              ) : null}
              <Button to="/about" className="mt-5">{publicCopy(aboutBlock.buttonLabel, "Learn More")}</Button>
            </div>
          </div>
        </Section>
      ) : null}

      {visible(vis, "services") && services.length ? (
        <Section className="bg-white">
          <SectionHeader kicker="Services" title="What we offer" action={<Button to="/services" variant="ghost">View all</Button>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return <ServiceCard key={String(item.slug)} item={item} icon={<Icon className="h-4 w-4" />} />;
            })}
          </div>
        </Section>
      ) : null}

      {visible(vis, "programs") && programs.length ? (
        <Section>
          <SectionHeader kicker="Training programs" title="Featured programs" action={<Button to="/training-programs" variant="ghost">View all programs</Button>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((item) => <TrainingProgramCard key={String(item.slug)} item={item} />)}
          </div>
        </Section>
      ) : null}

      {visible(vis, "certification") ? (
        <Section className="bg-white">
          <SectionHeader kicker="Certification" title="Your certification journey" />
          <ol className="grid gap-3 sm:grid-cols-4">
            {[
              ["01", "Register"],
              ["02", "Enroll"],
              ["03", "Complete course"],
              ["04", "Receive certificate"],
            ].map(([num, label], index) => (
              <li key={label} className="relative rounded-[15px] border border-line bg-paper p-3 text-center">
                <span className="text-[12px] font-extrabold text-sage">{num}</span>
                <p className="mt-1 text-[13px] font-bold text-ink">{label}</p>
                {index < 3 ? <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-[#cfe0d6] sm:block" /> : null}
              </li>
            ))}
          </ol>
          <div className="mt-5">
            <Button href={certificationUrl("/signup")}>Start Your Certification</Button>
          </div>
        </Section>
      ) : null}

      {visible(vis, "whyChoose") && whyItems.length ? (
        <Section>
          <SectionHeader kicker="Why IRISH Wellness" title={publicCopy(why.heading, "Why choose IRISH Wellness")} />
          <div className="grid gap-4 md:grid-cols-3">
            {whyItems.map((item, index) => {
              const Icon = whyIcons[index % whyIcons.length];
              return (
                <FeatureItem
                  key={String(item.title)}
                  icon={<Icon className="h-4 w-4" />}
                  title={publicCopy(item.title)}
                  description={publicCopy(item.description)}
                />
              );
            })}
          </div>
        </Section>
      ) : null}

      {visible(vis, "events") && camps.length ? (
        <Section className="bg-white">
          <SectionHeader kicker="Training camps" title="Upcoming camps" action={<Button to="/training-camps" variant="ghost">View all</Button>} />
          <div className="grid gap-4 md:grid-cols-3">
            {camps.map((item) => (
              <Link key={String(item.slug)} to={`/training-camps/${item.slug}`} className="rounded-[15px] border border-line p-4">
                <h3 className="text-[17px] font-extrabold">{publicCopy(item.title)}</h3>
                <p className="mt-1 text-[13px] text-muted">{item.startAt ? String(item.startAt).slice(0, 10) : ""}</p>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      {visible(vis, "events") && workshops.length ? (
        <Section>
          <SectionHeader kicker="Workshops" title="Upcoming workshops" action={<Button to="/workshops" variant="ghost">View all</Button>} />
          <div className="grid gap-4 md:grid-cols-3">
            {workshops.map((item) => (
              <Link key={String(item.slug)} to={`/workshops/${item.slug}`} className="rounded-[15px] border border-line bg-white p-4">
                <h3 className="text-[17px] font-extrabold">{publicCopy(item.title)}</h3>
                <p className="mt-1 text-[13px] text-muted">{item.startAt ? String(item.startAt).slice(0, 10) : ""}</p>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      {visible(vis, "testimonials") && testimonials.length ? (
        <Section className="bg-white">
          <SectionHeader kicker="Testimonials" title="What people say" />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <blockquote key={index} className="rounded-[15px] border border-line p-4">
                <p className="text-[14px] leading-[1.55] text-ink">{publicCopy(item.content)}</p>
                <footer className="mt-3 text-[13px] font-bold text-muted">
                  {publicCopy(item.name)}{item.designation ? ` · ${publicCopy(item.designation)}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </Section>
      ) : null}

      {visible(vis, "blogs") && blogs.length ? (
        <Section>
          <SectionHeader kicker="Blogs" title="Latest articles" action={<Button to="/blogs" variant="ghost">View all</Button>} />
          <div className="grid gap-4 md:grid-cols-3">
            {blogs.map((item) => <BlogCard key={String(item.slug)} item={item} />)}
          </div>
        </Section>
      ) : null}

      {visible(vis, "gallery") && gallery.length ? (
        <Section className="bg-white">
          <SectionHeader kicker="Gallery" title="From our training" action={<Button to="/gallery" variant="ghost">View gallery</Button>} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((item, index) => (
              <SafeImage key={index} src={publicCopy(item.image)} alt={publicCopy(item.altText || item.title, "")} className="h-36 w-full rounded-[12px] object-cover" />
            ))}
          </div>
        </Section>
      ) : null}

      {visible(vis, "faq") && faqs.length ? (
        <Section>
          <SectionHeader kicker="FAQ" title="Common questions" action={<Button to="/faq" variant="ghost">View all</Button>} />
          <FAQAccordion items={faqs} />
        </Section>
      ) : null}

      {visible(vis, "contactCta") ? (
        <ContactCTA
          heading={publicCopy(cta.heading, "Enquire about training and certification")}
          description={publicCopy(cta.description, "Ask about programs, camps, workshops, or certification.")}
          label={publicCopy(cta.buttonLabel, "Contact Us")}
        />
      ) : null}
    </>
  );
}
