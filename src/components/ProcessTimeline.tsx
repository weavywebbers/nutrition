import { PROCESS_STEPS } from "@/lib/site-data";

export function ProcessTimeline() {
  return (
    <section className="bg-surface-warm py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
          What happens after you book
        </h2>

        <ol className="mt-12 grid gap-6 md:grid-cols-5">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl bg-canvas p-5"
            >
              <span className="font-label-mono text-xs text-terracotta">{item.step}</span>
              <h3 className="mt-2 font-editorial text-2xl uppercase leading-none text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
