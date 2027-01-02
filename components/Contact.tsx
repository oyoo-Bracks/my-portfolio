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
    value: "Lacerna's GitHub profile",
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
    value: "Lacerna on Carrd",
    href: "https://oyooillust.carrd.co",
    icon: Globe,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-border-color px-6 py-20 md:py-28"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-semibold tracking-tight text-primary-text md:text-4xl">
          {`Let's Connect`}
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-secondary-text">
          {`I'm open to opportunities and connections. Feel free to reach out through any of these platforms.`}
        </p>
      </div>

      <div className="grid border-t border-border-color sm:grid-cols-2 sm:gap-x-10">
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
              className="group flex min-w-0 items-center justify-between gap-4 rounded-xl border-b border-border-color px-3 py-5 transition-colors hover:bg-card-bg"
            >
              <div className="flex min-w-0 items-center gap-4">
                <Icon
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-primary-accent"
                />
                <div className="min-w-0">
                  <h3 className="font-medium text-primary-text">
                    {contact.label}
                  </h3>

                  <p className="truncate text-sm text-secondary-text">
                    {contact.value}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="shrink-0 text-primary-accent transition-transform group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
