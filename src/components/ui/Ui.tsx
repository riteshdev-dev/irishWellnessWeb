import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { mediaUrl } from "../../config/env.ts";
import { publicCopy } from "../../utils/copy.ts";

export const siteShellClass =
  "mx-auto w-full max-w-[1440px] px-4 md:px-6 lg:px-10 xl:px-12";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${siteShellClass} ${className}`}>{children}</div>;
}

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`py-8 md:py-12 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  kicker,
  title,
  description,
  action,
}: {
  kicker?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="max-w-2xl">
        {kicker ? <p className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-kicker">{kicker}</p> : null}
        <h2 className="text-[26px] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink md:text-[28px]">{title}</h2>
        {description ? <p className="mt-2 max-w-xl text-[14px] leading-[1.55] text-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="border-b border-line bg-white">
      <Container className="py-7 md:py-8">
        <h1 className="text-[30px] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink md:text-[34px]">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-[14px] leading-[1.55] text-muted">{description}</p> : null}
      </Container>
    </div>
  );
}

type BtnProps = {
  to?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const btnClass = {
  primary: "bg-[#18583f] text-white hover:bg-[#104730] border-[#18583f]",
  secondary: "bg-white text-[#173e2e] border-[#e2eae4] hover:bg-[#f1f7f3]",
  ghost: "bg-transparent text-[#18583f] border-transparent hover:underline px-0",
};

export function Button({ to, href, variant = "primary", children, className = "", ...rest }: BtnProps) {
  const styles = `inline-flex h-10 items-center justify-center gap-1.5 rounded-[9px] border px-4 text-[14px] font-bold transition ${btnClass[variant]} ${className}`;
  if (to) return <Link to={to} className={styles}>{children}</Link>;
  if (href) return <a href={href} className={styles}>{children}</a>;
  return <button type={rest.type ?? "button"} className={styles} {...rest}>{children}</button>;
}

export function SafeImage({
  src,
  alt,
  className,
  fallback,
  eager,
  width,
  height,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallback?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);
  let resolved = "";
  if (!failed && src) {
    if (src.startsWith("http") || src.startsWith("data:") || src.startsWith("blob:")) {
      resolved = src;
    } else if (src.startsWith("/website/") || !src.startsWith("/")) {
      resolved = mediaUrl(src);
    } else {
      resolved = src;
    }
  }
  const display = resolved || fallback;
  if (!display) {
    return <div className={`bg-gradient-to-br from-[#e0d3bb] to-[#2c5a49] ${className ?? ""}`} aria-hidden />;
  }
  return (
    <img
      src={display}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export function ServiceCard({ item, icon }: { item: Record<string, unknown>; icon: ReactNode }) {
  const image = publicCopy(item.image);
  return (
    <Link to={`/services/${item.slug}`} className="group flex gap-3 rounded-[15px] border border-line bg-white p-4 transition hover:border-[#cfe0d6]">
      {image ? (
        <SafeImage src={image} alt="" className="h-12 w-12 shrink-0 rounded-[10px] object-cover" width={48} height={48} />
      ) : (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] bg-[#eaf4ed] text-sage">{icon}</span>
      )}
      <div className="min-w-0">
        <h3 className="text-[17px] font-extrabold text-ink">{publicCopy(item.title)}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.55] text-muted">{publicCopy(item.shortDescription)}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-sage">
          Learn more <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function TrainingProgramCard({ item }: { item: Record<string, unknown> }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[15px] border border-line bg-white">
      <SafeImage src={publicCopy(item.coverImage)} alt="" className="h-[150px] w-full object-cover" width={400} height={150} />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[17px] font-extrabold text-ink">{publicCopy(item.title)}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.55] text-muted">{publicCopy(item.shortDescription)}</p>
        <p className="mt-3 text-[12px] text-muted">
          {[publicCopy(item.duration), publicCopy(item.trainingMode)].filter(Boolean).join(" · ") || " "}
        </p>
        <Button to={`/training-programs/${item.slug}`} variant="secondary" className="mt-4 h-9 w-full">View details</Button>
      </div>
    </article>
  );
}

export function BlogCard({ item }: { item: Record<string, unknown> }) {
  return (
    <Link to={`/blogs/${item.slug}`} className="overflow-hidden rounded-[15px] border border-line bg-white">
      <SafeImage src={publicCopy(item.coverImage)} alt="" className="h-[140px] w-full object-cover" width={400} height={140} />
      <div className="p-4">
        {item.categoryName ? <p className="text-[11px] font-extrabold uppercase tracking-wide text-kicker">{String(item.categoryName)}</p> : null}
        <h3 className="mt-1 text-[17px] font-extrabold text-ink">{publicCopy(item.title)}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] text-muted">{publicCopy(item.shortDescription)}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-sage">Read more <ArrowRight className="h-3.5 w-3.5" /></span>
      </div>
    </Link>
  );
}

export function EventCard({ item, base }: { item: Record<string, unknown>; base: string }) {
  return (
    <Link to={`${base}/${item.slug}`} className="block rounded-[15px] border border-line bg-white p-4">
      <SafeImage src={publicCopy(item.coverImage)} alt="" className="mb-3 h-[120px] w-full rounded-[10px] object-cover" width={400} height={120} />
      <h3 className="text-[17px] font-extrabold text-ink">{publicCopy(item.title)}</h3>
      <p className="mt-1 text-[13px] text-muted">{item.startAt ? String(item.startAt).slice(0, 10) : ""}{item.location ? ` · ${publicCopy(item.location)}` : ""}</p>
    </Link>
  );
}

export function FeatureItem({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <article className="rounded-[15px] border border-line bg-white p-4">
      <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[#eaf4ed] text-sage">{icon}</span>
      <h3 className="mt-3 text-[16px] font-extrabold text-ink">{title}</h3>
      <p className="mt-1 text-[13px] leading-[1.55] text-muted">{description}</p>
    </article>
  );
}

export function FAQAccordion({ items }: { items: Array<Record<string, unknown>> }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-2">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={index} className="rounded-[12px] border border-line bg-white">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[14px] font-bold text-ink"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              {publicCopy(item.question)}
              <ChevronDown className={`h-4 w-4 shrink-0 text-sage transition ${expanded ? "rotate-180" : ""}`} />
            </button>
            {expanded ? (
              <div className="px-4 pb-4 text-[13px] leading-[1.6] text-muted" dangerouslySetInnerHTML={{ __html: publicCopy(item.answer) }} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function ContactCTA({ heading, description, label }: { heading: string; description: string; label: string }) {
  return (
    <Section>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-line bg-[#eaf4ed] px-5 py-6 md:px-7">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink">{heading}</h2>
          <p className="mt-1 text-[14px] text-muted">{description}</p>
        </div>
        <Button to="/contact">{label}</Button>
      </div>
    </Section>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[15px] border border-line bg-white px-6 py-10 text-center">
      <h2 className="text-[16px] font-extrabold text-ink">{title}</h2>
      <p className="mt-1 text-[13px] text-muted">{text}</p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-[12px] border border-[#f2cece] bg-[#fff0f0] px-4 py-3 text-[13px] text-[#a73535]">{message}</div>
  );
}

function Pulse({ className }: { className: string }) {
  return <div className={`animate-pulse rounded bg-[#e8efe9] ${className}`} />;
}

export function LoadingSkeleton({ variant = "cards" }: { variant?: "cards" | "detail" | "home" }) {
  if (variant === "home") {
    return (
      <Section className="bg-white">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Pulse className="h-3 w-24" />
            <Pulse className="mt-3 h-10 w-full max-w-md" />
            <Pulse className="mt-3 h-16 w-full max-w-lg" />
            <div className="mt-5 flex gap-2">
              <Pulse className="h-10 w-40 rounded-[9px]" />
              <Pulse className="h-10 w-36 rounded-[9px]" />
            </div>
          </div>
          <Pulse className="h-[240px] w-full rounded-[16px] md:h-[320px]" />
        </div>
      </Section>
    );
  }

  return (
    <>
      <div className="border-b border-line bg-white">
        <Container className="py-7 md:py-8">
          <Pulse className="h-8 w-56" />
          <Pulse className="mt-3 h-4 w-full max-w-xl" />
        </Container>
      </div>
      <Section>
        {variant === "detail" ? (
          <>
            <Pulse className="mb-6 h-56 w-full rounded-[16px]" />
            <Pulse className="h-4 w-full max-w-3xl" />
            <Pulse className="mt-2 h-4 w-full max-w-2xl" />
            <Pulse className="mt-2 h-4 w-2/3 max-w-xl" />
          </>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((key) => (
              <Pulse key={key} className="h-[220px] rounded-[15px]" />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
