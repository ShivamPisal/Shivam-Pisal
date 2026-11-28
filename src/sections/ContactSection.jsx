import { useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Check, Copy } from "lucide-react";
import { SiGmail, SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { smoothEase, contactItems } from "../data/sectionMeta";
import SectionTitle from "../components/SectionTitle";
import Reveal, { itemVariants } from "../components/Reveal";
import ContactForm from "../components/ContactForm";

const CONTACT_EMAIL = "shivampisal.866@gmail.com";

function ContactSection() {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <>
      <Reveal
        id="contact"
        amount={0.03}
        className="section-shell surface-muted animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-14 lg:px-10"
      >
        <div className="section-aurora" />
        <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
        <SectionTitle
          eyebrow="Contact"
          title="Let's talk about software engineering opportunities"
          subtitle="I'm open to full-time software engineering roles, freelance builds, and product teams working on backend systems, cloud applications, industrial software, AI-assisted workflows, or full-stack web products."
          className="mb-8 md:mb-10"
        />

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <ContactForm />

          <motion.div variants={itemVariants} className="grid gap-3">
            <div className="premium-card glass-panel rounded-lg p-4 md:p-5">
              <p className="text-eyebrow uppercase tracking-eyebrow text-accent">
                Direct contact
              </p>
              <h3 className="mt-2 font-heading text-3xl font-semibold text-ink dark:text-paper">
                Prefer a direct route?
              </h3>
              <p className="mt-3 text-sm leading-7 text-ink/72 dark:text-paper/72 md:text-base">
                Reach out by email or connect through GitHub and LinkedIn. I'm
                especially interested in full-time roles, freelance builds,
                backend systems, cloud applications, industrial software, and
                developer-focused products.
              </p>
              <button
                type="button"
                onClick={copyEmail}
                className="interactive-ring btn-soft-accent mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-label font-semibold uppercase tracking-label transition"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Email copied" : "Copy email address"}
              </button>
              <span aria-live="polite" className="sr-only">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            {contactItems.map((item, index) => (
              <motion.a
                key={item.label}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.42, delay: index * 0.08, ease: smoothEase }}
                whileHover={reduceMotion ? undefined : { x: 6 }}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="interactive-ring premium-card glass-panel flex items-center justify-between rounded-lg p-3.5 transition hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border ${item.badgeClassName}`}
                  >
                    <item.icon size={18} className={item.iconClassName} />
                  </div>
                  <div>
                    <p className="text-eyebrow uppercase tracking-eyebrow text-ink/42 dark:text-paper/42">
                      Connect
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink dark:text-paper">
                      {item.label}
                    </p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-accent" />
              </motion.a>
            ))}

            <div className="premium-card glass-panel rounded-lg p-4 md:p-5">
              <div className="flex items-center gap-3 text-accent">
                <BriefcaseBusiness size={18} />
                <span className="text-eyebrow font-semibold uppercase tracking-eyebrow">
                  Open to opportunities
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-ink/72 dark:text-paper/72 md:text-base">
                I'm interested in roles where I can contribute across backend
                development, frontend implementation, cloud workflows, database
                systems, industrial software, and AI-assisted engineering. If
                your team values clean execution and practical problem-solving,
                I'd be glad to connect.
              </p>
            </div>
          </motion.div>
        </div>
      </Reveal>

      <motion.footer
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: smoothEase }}
        className="premium-card relative overflow-hidden rounded-lg border border-accent/18 bg-panel-contact px-5 py-6 text-center shadow-raised-sm"
      >
        <div className="metal-line-animated absolute left-6 right-6 top-0" />
        <p className="font-heading text-xl font-semibold text-ink dark:text-paper">
          Shivam Pisal
        </p>
        <p className="mt-2 text-sm uppercase tracking-eyebrow text-accent dark:text-indigo-200">
          AI-Assisted Software Engineer
        </p>
        <p className="mt-3 text-sm text-ink/80 dark:text-paper/72">
          Building practical software with Java, React, AWS, SQL, industrial
          systems, and AI-assisted workflows.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm font-medium text-ink/82 dark:text-paper/74">
          <a
            href="mailto:shivampisal.866@gmail.com"
            className="inline-flex items-center gap-2 transition hover:text-accent dark:hover:text-indigo-200"
          >
            <SiGmail size={16} className="text-brand-gmail" />
            Email
          </a>
          <a
            href="https://github.com/ShivamPisal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-accent dark:hover:text-indigo-200"
          >
            <SiGithub size={16} className="text-slate-900 dark:text-white" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shivam-pisal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-accent dark:hover:text-indigo-200"
          >
            <FaLinkedin size={16} className="text-brand-linkedin" />
            LinkedIn
          </a>
        </div>
        <p className="mt-4 text-xs uppercase tracking-caps text-ink/58 dark:text-paper/46">
          © {new Date().getFullYear()} Shivam Pisal
        </p>
      </motion.footer>
    </>
  );
}

export default ContactSection;
