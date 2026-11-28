import { useState } from "react";
import { m as motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import Reveal, { itemVariants } from "../components/Reveal";
import ContactForm from "../components/ContactForm";

const CONTACT_EMAIL = "shivampisal.866@gmail.com";
const socials = [
  { label: "GitHub", href: "https://github.com/ShivamPisal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shivam-pisal" },
];

function ContactSection() {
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
        as="section"
        id="contact"
        amount={0.05}
        className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
      >
        <motion.div variants={itemVariants} className="border-t border-line pt-5">
          <p className="label flex gap-6 text-muted">
            <span className="tabular-nums">(06)</span>
            <span>Contact</span>
          </p>
          <h2 className="mt-8 text-display font-bold tracking-display md:mt-12">
            Let's work
            <br />
            together<span className="text-brand">.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <p className="max-w-md text-lead font-medium tracking-tight text-balance">
              Open to full-time engineering roles, freelance builds, and teams working on backend,
              cloud, industrial or AI-assisted software.
            </p>

            <div className="mt-10">
              <p className="label text-muted">Email</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="link-underline mt-2 inline-block break-all text-xl font-medium tracking-tight sm:text-2xl"
              >
                {CONTACT_EMAIL}
              </a>
              <div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-3 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "Copied to clipboard" : "Copy address"}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>
            </div>

            <div className="mt-10">
              <p className="label text-muted">Elsewhere</p>
              <ul className="mt-3 flex gap-8">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-lg font-medium"
                    >
                      <span className="link-underline">{social.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </motion.div>
        </div>
      </Reveal>

      <footer className="mx-auto max-w-[90rem] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Shivam Pisal. Built with React and Tailwind CSS.</p>
          <a href="#hero" className="group inline-flex items-center gap-1.5 hover:text-fg">
            <span className="link-underline">Back to top</span>
            <ArrowUp size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </>
  );
}

export default ContactSection;
