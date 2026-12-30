import { PRINCIPLES, SITE } from "@/lib/site-data";

const CARD_TONES = [
  "bg-[#f3ecd2] text-[#4a4632]",
  "bg-[#ede5c6] text-[#4a4632]",
  "bg-[#e6ddbc] text-[#4a4632]",
  "bg-[#dfd5b0] text-[#3c3928]",
  "bg-[#4a4632] text-[#f8f3dd]",
];

const STICKY_OFFSETS = [
  "top-[84px]",
  "top-[100px]",
  "top-[116px]",
  "top-[132px]",
  "top-[148px]",
];

export function AboutPrinciples() {
  return (
    <section id="about" className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered editorial intro */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-label-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
            How I work
          </p>
          <h2 className="mt-3 font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
            Simple rules that fit a real kitchen
          </h2>
          <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-ink-muted">
            <p>
              Most people do not come to a dietitian because they need another strict list of
              forbidden foods. They come tired of hearing conflicting advice: quit rice, skip
              dinner, cook separate meals from the rest of the family.
            </p>
            <p>
              I started Arisa Nutrition to keep things practical. Backed by therapeutic
              nutrition training and hospital work, including my oncology nutrition internship
              at Jarurat Care Foundation, every plan starts with your lab reports, your daily
              schedule, and what is already cooked at home.
            </p>
            <p className="font-medium text-ink">
              If a diet falls apart the minute you have a busy week or a family wedding, it is
              the wrong plan.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-xl">
            <p className="font-label-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              Qualifications
            </p>
            <ul className="mx-auto mt-3.5 grid w-fit gap-x-8 gap-y-2.5 text-left text-sm text-ink-muted sm:grid-cols-2">
              {SITE.practitioner.credentials.map((credential) => (
                <li key={credential} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.48rem] h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                  />
                  <span>{credential}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Centered sticky overlapping card stack (matching Well's exact mechanic) */}
        <div className="mx-auto mt-14 max-w-[700px] pb-16 sm:mt-16 sm:pb-24">
          <ol className="flex flex-col gap-6 sm:gap-8">
            {PRINCIPLES.map((principle, idx) => {
              const isLast = idx === PRINCIPLES.length - 1;
              const tone = CARD_TONES[idx] ?? CARD_TONES[0];
              const stickyTop = STICKY_OFFSETS[idx] ?? "top-[148px]";

              return (
                <li
                  key={principle.number}
                  style={{ zIndex: idx + 1 }}
                  className={`sticky ${stickyTop} min-h-[300px] rounded-[28px] p-7 shadow-[0_-8px_30px_rgba(14,13,11,0.06)] transition-transform duration-200 sm:min-h-[340px] sm:p-10 ${tone}`}
                >
                  <div className="flex h-full flex-col justify-between gap-12">
                    <div>
                      <span
                        className={`font-label-mono text-xs uppercase tracking-[0.12em] ${
                          isLast ? "text-terracotta" : "text-[#736e4e]"
                        }`}
                      >
                        {principle.number}
                      </span>
                      <h3 className="mt-3 font-editorial text-[2.3rem] uppercase leading-[0.94] sm:text-[3.2rem]">
                        {principle.title}
                      </h3>
                    </div>

                    <p
                      className={`max-w-lg text-[1rem] leading-relaxed sm:text-[1.1rem] ${
                        isLast ? "text-canvas/85" : "text-[#4a4632]/85"
                      }`}
                    >
                      {principle.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
