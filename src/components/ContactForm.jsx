import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, LoaderCircle, TriangleAlert } from "lucide-react";

const FORM_ENDPOINT = "https://formspree.io/f/xykbbnll";
const CONTACT_EMAIL = "shivampisal.866@gmail.com";

function Field({ as = "input", label, id, ...props }) {
  const Control = as;
  return (
    <div>
      <label htmlFor={id} className="label text-muted">
        {label}
      </label>
      <Control
        id={id}
        {...props}
        className="mt-2 block w-full resize-y border-0 border-b border-line bg-transparent px-0 py-2.5 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-fg focus-visible:outline-none disabled:opacity-60"
      />
    </div>
  );
}

// Sends to Formspree in the background and reports the result in place.
// Without JavaScript, the same <form> still posts normally (action/method).
function ContactForm() {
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
    <form action={FORM_ENDPOINT} method="POST" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-line pt-8"
          >
            <CheckCircle2 size={28} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <p className="mt-4 text-2xl font-semibold tracking-tight">Message sent. Thank you!</p>
            <p className="mt-2 text-base leading-7 text-muted">
              It's in my inbox. I'll reply to the email address you gave.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="link-underline mt-6 text-sm font-medium"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.div key="fields" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <fieldset disabled={sending} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="contact-name" type="text" name="name" label="Name" autoComplete="name" maxLength={100} required />
                <Field id="contact-email" type="email" name="email" label="Email" autoComplete="email" maxLength={200} required />
              </div>
              <Field
                id="contact-message"
                as="textarea"
                name="message"
                label="Message"
                rows="4"
                placeholder="A role, a project, or just hello."
                minLength={10}
                maxLength={5000}
                required
              />
              {/* Honeypot: hidden from people, filled in by bots; Formspree drops those submissions. */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <input type="hidden" name="_subject" value="New message from shivampisal.vercel.app" />
            </fieldset>

            <button
              type="submit"
              disabled={sending}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-4 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
            >
              {sending ? "Sending…" : "Send message"}
              {sending ? (
                <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-live="polite" className="mt-4 text-sm">
        {status === "error" && (
          <p className="flex items-start gap-2 text-fg">
            <TriangleAlert size={16} className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>
              The message couldn't be sent. Please try again, or email me directly at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
              .
            </span>
          </p>
        )}
        {status === "success" && <span className="sr-only">Message sent successfully.</span>}
      </div>
    </form>
  );
}

export default ContactForm;
