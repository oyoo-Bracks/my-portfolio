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
        <p className="mb-3 text-sm font-medium tracking-widest text-stone-400">
          GET IN TOUCH
        </p>

        <h2 className="text-3xl font-bold text-stone-100 md:text-4xl">
          {`Let's Connect`}
        </h2>

        <p className="mt-4 max-w-xl leading-relaxed text-stone-400">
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
              className="group min-w-0 flex items-center gap-4 rounded-xl border border-stone-800 bg-[#302E2A] p-5 transition-all hover:-translate-y-1 hover:border-stone-600"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#242321] text-stone-300 transition-colors group-hover:text-white">
                <Icon size={22} />
              </div>

              <div className="min-w-0">
                <h3 className="font-medium text-stone-100">{contact.label}</h3>

                <p className="truncate text-sm text-stone-400">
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
