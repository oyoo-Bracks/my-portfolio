import { Mail, Phone, Globe } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contacts = [
  {
    label: "Email",
    value: "lacerna.joseangelo.work@gmail.com",
    href: "mailto:lacerna.joseangelo.work@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+63 967 470 4228",
    href: "tel:+639674704228",
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/oyoo-Bracks",
    href: "https://github.com/oyoo-Bracks",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/jose-angelo-lacerna-8a607637b/",
    href: "https://www.linkedin.com/in/jose-angelo-lacerna-8a607637b/",
    icon: FaLinkedin,
  },
  {
    label: "Personal Website",
    value: "oyooillust.carrd.co",
    href: "https://oyooillust.carrd.co",
    icon: Globe,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
          GET IN TOUCH
        </p>

        <h2 className="text-3xl font-bold text-primary-text md:text-4xl">
          {`Let's Connect`}
        </h2>

        <p className="mt-4 max-w-xl leading-relaxed text-secondary-text">
          {`I'm open to opportunities and connections. Feel free to reach out through any of these platforms.`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.label}
              href={contact.href}
              target={
                contact.label === "Email" || contact.label === "Phone"
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              className="group min-w-0 flex items-center gap-4 rounded-xl border border-secondary-accent bg-card-bg p-5 transition-all hover:-translate-y-1 hover:border-primary-accent"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-main-bg text-primary-accent transition-colors group-hover:text-primary-accent">
                <Icon size={22} />
              </div>

              <div className="min-w-0">
                <h3 className="font-medium text-primary-text">{contact.label}</h3>

                <p className="truncate text-sm text-secondary-text">
                  {contact.value}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
