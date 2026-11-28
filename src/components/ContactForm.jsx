import { useRef, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { CheckCircle2, LoaderCircle, RotateCcw, Send, TriangleAlert } from "lucide-react";
import { itemVariants } from "./Reveal";

const FORM_ENDPOINT = "https://formspree.io/f/xykbbnll";
const CONTACT_EMAIL = "shivampisal.866@gmail.com";

function FloatingField({ as = "input", label, className = "", ...props }) {
  const Field = as;

  return (
    <label className={`group relative block ${className}`}>
      <Field
        {...props}
        placeholder=" "
        className="peer w-full rounded-md border border-accent/18 bg-white/55 px-4 pb-2.5 pt-5 text-sm text-ink outline-none transition focus:border-accent focus:bg-white/80 focus:ring-4 focus:ring-accent/10 disabled:opacity-60 dark:bg-white/[0.04] dark:text-paper dark:focus:bg-white/[0.06]"
      />
      <span className="pointer-events-none absolute left-4 top-2.5 text-sm text-ink/48 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-caps peer-focus:text-accent dark:text-paper/45 dark:peer-focus:text-accent-soft">
        {label}
      </span>
    </label>
  );
}

// Sends to Formspree in the background and reports the result in place.
// Without JavaScript, the same <form> still posts normally (action/method).
function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Capture the data before "sending" disables the fieldset (disabled fields are left out of FormData).
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <motion.form
      ref={formRef}
      variants={itemVariants}
      action={FORM_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="premium-card animated-border glass-panel flex flex-col rounded-lg p-5 md:p-6 lg:self-start"
    >
      <div className="mb-3.5">
        <p className="text-eyebrow uppercase tracking-eyebrow text-accent">Send a message</p>
        <h3 className="mt-2 font-heading text-3xl font-semibold text-ink dark:text-paper">
          Start the conversation
        </h3>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col items-start gap-3 rounded-md border border-emerald-500/25 bg-emerald-500/10 p-5"
          >
            <CheckCircle2 size={28} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <div>
              <p className="font-heading text-xl font-semibold text-ink dark:text-paper">
                Message sent. Thank you!
              </p>
              <p className="mt-1 text-sm leading-6 text-ink/72 dark:text-paper/70">
                It's in my inbox. I'll reply to the email address you gave.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="interactive-ring btn-soft-accent mt-1 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-label font-semibold uppercase tracking-label transition"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.div key="fields" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <fieldset disabled={sending} className="space-y-2">
              <FloatingField type="text" name="name" label="Your name" autoComplete="name" maxLength={100} required />
              <FloatingField type="email" name="email" label="Email address" autoComplete="email" maxLength={200} required />
              <FloatingField as="textarea" name="message" label="Project details" rows="4" minLength={10} maxLength={5000} required />
              {/* Honeypot: hidden from people, filled in by bots; Formspree drops those submissions. */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <input type="hidden" name="_subject" value="New message from shivampisal.vercel.app" />
            </fieldset>

            <button
              type="submit"
              disabled={sending}
              className="interactive-ring animated-border btn-gradient-primary mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold uppercase tracking-caps transition disabled:cursor-wait disabled:opacity-75"
            >
              {sending ? (
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              ) : (
                <Send size={18} aria-hidden="true" />
              )}
              {sending ? "Sending…" : "Send Message"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-live="polite" className="mt-3 min-h-0 text-sm">
        {status === "error" && (
          <p className="flex items-start gap-2 rounded-md border border-rose-500/25 bg-rose-500/10 p-3 text-ink/85 dark:text-paper/85">
            <TriangleAlert size={16} className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>
              The message couldn't be sent. Please try again, or email me directly at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-accent underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
              .
            </span>
          </p>
        )}
        {status === "success" && <span className="sr-only">Message sent successfully.</span>}
      </div>
    </motion.form>
  );
}

export default ContactForm;
