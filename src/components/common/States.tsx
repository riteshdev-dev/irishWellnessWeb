import type { ReactNode } from "react";

export function PageState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-heading text-3xl text-ink">{title}</h1>
      <p className="mt-3 text-muted">{text}</p>
      {children}
    </div>
  );
}

export function LoadingBlock() {
  return <PageState title="Loading" text="Fetching the latest published content." />;
}

export function ErrorBlock({ message }: { message: string }) {
  return <PageState title="Unable to load this page" text={message} />;
}

export function EmptyBlock({ title, text }: { title: string; text: string }) {
  return <PageState title={title} text={text} />;
}

export function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p> : null}
      {title ? <h2 className="font-heading mb-10 max-w-3xl text-4xl text-ink md:text-5xl">{title}</h2> : null}
      {children}
    </section>
  );
}
