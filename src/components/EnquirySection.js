import { MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/SectionHeading";
import { SITE, telHref } from "@/lib/site";

// Admission enquiry form with the office contacts beside it.
export default function EnquirySection({ id, title = "Admission enquiry", className = "py-20" }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-ink/[0.07] bg-white shadow-xl lg:grid-cols-[1fr_1.5fr]">
          <div className="bg-maroon-texture p-8 text-white sm:p-10">
            <Eyebrow light>प्रवेश</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 text-white/70">Send us your details and the Vidyapeeth office will contact you.</p>
            <ul className="mt-8 space-y-4 text-white/85">
              {SITE.phones.map((n) => (
                <li key={n}>
                  <a href={telHref(n)} className="flex items-center gap-3 font-semibold hover:text-marigold">
                    <Phone className="h-5 w-5 shrink-0 text-marigold" /> +91 {n}
                  </a>
                </li>
              ))}
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-marigold" /> {SITE.address}</li>
            </ul>
          </div>
          <div className="p-6 sm:p-10">
            <EnquiryForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
