import { m as motion, useReducedMotion } from "framer-motion";

function TimelineSection({ items, emptyState }) {
  const reduceMotion = useReducedMotion();

  if (!items.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="premium-card mx-auto max-w-3xl rounded-md border border-accent/18 bg-white/70 p-6 text-center shadow-raised-sm dark:bg-white/[0.03] md:p-8"
      >
        <p className="text-label font-bold uppercase text-steel dark:text-accent-soft">
          {emptyState.eyebrow}
        </p>
        <h3 className="mt-4 font-heading text-2xl font-semibold text-ink dark:text-paper md:text-3xl">
          {emptyState.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-ink/82 dark:text-paper/74 md:text-base md:leading-8">
          {emptyState.description}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="pointer-events-none absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-accent/60 to-transparent md:left-1/2 md:block" />
      <div className="space-y-6 md:space-y-8">
        {items.map((item, idx) => {
          const LogoIcon = item.logoIcon;
          const LogoImage = item.logoImage;
          const MarkerIcon = item.icon;
          const markerClassName = item.iconClassName ?? "text-accent";
          const markerBadgeClassName =
            item.iconBadgeClassName ??
            "border-accent/40 bg-paper text-accent";

          return (
            <motion.article
              key={`${item.title}-${item.period}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`relative grid gap-4 md:grid-cols-2 ${
                idx % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              <div className="hidden md:flex" />
              <div className={`relative ${idx % 2 === 0 ? "md:pr-10" : "md:pl-10"}`}>
                <div className={`absolute top-8 hidden h-px w-10 bg-accent/40 md:block ${idx % 2 === 0 ? "left-0" : "right-0"}`} />
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          // Literal rgb of --color-accent: Framer can't interpolate CSS variables in shadows.
                          boxShadow: [
                            "0 0 0 rgba(124,110,230,0)",
                            "0 0 26px rgba(124,110,230,0.18)",
                            "0 0 0 rgba(124,110,230,0)",
                          ],
                        }
                  }
                  transition={{ duration: 3.8, repeat: Infinity, delay: idx * 0.35 }}
                  className={`absolute top-5 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border shadow-glow-soft dark:bg-ink! md:flex ${markerBadgeClassName} ${
                    idx % 2 === 0 ? "right-[-1.7rem]" : "left-[-0.8rem]"
                }`}
                >
                  {MarkerIcon ? (
                    <MarkerIcon
                      size={18}
                      strokeWidth={1.7}
                      className={markerClassName}
                    />
                  ) : (
                    <span className={`text-eyebrow font-bold ${item.logoClassName ?? "text-accent"}`}>
                      {item.logoText}
                    </span>
                  )}
                </motion.div>

                <div className="premium-card glass-panel rounded-md p-5 md:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-full border border-accent/22 bg-accent/10 px-3 py-1 text-label font-semibold uppercase text-accent">
                      {item.period}
                    </div>
                    {(LogoImage || LogoIcon || item.logoText) && (
                      <div className={`inline-flex h-9 w-20 items-center justify-center rounded-xl border bg-white/88 px-2 inset-shadow-highlight dark:bg-white/90 ${item.logoBadgeClassName ?? item.iconBadgeClassName ?? "border-accent/22 bg-accent/10"}`}>
                        {LogoImage ? (
                          <img
                            src={LogoImage}
                            alt={item.logoAlt ?? `${item.org} logo`}
                            loading="lazy"
                            decoding="async"
                            className="h-5 w-14 object-contain"
                          />
                        ) : LogoIcon ? (
                          <LogoIcon size={20} className={item.logoClassName ?? "text-accent"} />
                        ) : (
                          <span className={`text-sm font-extrabold tracking-normal ${item.logoClassName ?? "text-accent"}`}>
                            {item.logoText}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <h3 className="font-heading text-2xl font-semibold leading-tight text-ink dark:text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-ink/72 dark:text-paper/72">
                    {item.org}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-ink/70 dark:text-paper/72 md:text-base">
                    {item.details}
                  </p>
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-ring btn-soft-accent mt-5 inline-flex items-center justify-center rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-label transition"
                    >
                      View Certificate
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default TimelineSection;
