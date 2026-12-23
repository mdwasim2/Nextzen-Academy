import { useState } from "react";
import axios from "axios";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "react-router";
import { Arrow, Section, SectionHead } from "../../common/ui";
import { buttonClass } from "../../common/buttonClass";
import { contact } from "../../data/contact";

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

const details = [
  { icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: contact.phone, href: contact.whatsappHref },
  ...contact.addresses.map((address) => ({ icon: MapPin, label: "Location", value: address })),
];

const inputClass =
  "mt-2 w-full rounded-lg border border-ink/25 bg-white px-4 py-3 text-base text-ink transition-colors duration-150 hover:border-ink/50";

const ContactForm = ({ as = "h2" }) => {
  // Enroll links open this form with the course name as the subject
  const [params] = useSearchParams();
  const [formData, setFormData] = useState({ ...emptyForm, subject: params.get("course") ?? "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const Heading = as;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);
    try {
      const res = await axios.post("https://nextgen-2-e3jk.onrender.com/api/contact", formData);
      setStatus({ ok: true, text: res.data.message || "Message sent" });
      setFormData(emptyForm);
    } catch (error) {
      setStatus({ ok: false, text: error.response?.data?.message || "The message was not sent. Try again or call us." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          {as === "h1" ? (
            <Heading className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl xl:text-[64px]">
              Talk to us about admission
            </Heading>
          ) : (
            <SectionHead title="Talk to us about admission" />
          )}
          <p className="mt-4 max-w-xl text-lg leading-7">
            Contact us for admission, consultancy and course details in solar and electrical system installation and maintenance.
          </p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={`${label}-${value}`} className="flex items-center gap-4 py-5">
                <Icon size={20} strokeWidth={1.5} className="shrink-0 text-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium text-ink underline-offset-4 hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-8">
          {fields.map((field) => (
            <label key={field.name} className="text-sm font-medium text-ink">
              {field.label}
              <input name={field.name} type={field.type} autoComplete={field.autoComplete} required value={formData[field.name]} onChange={handleChange} className={inputClass} />
            </label>
          ))}
          <label className="text-sm font-medium text-ink sm:col-span-2">
            Message
            <textarea name="message" rows="5" required value={formData.message} onChange={handleChange} className={inputClass} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={loading} className={`${buttonClass()} w-full disabled:opacity-60`}>
              {loading ? "Sending" : "Send message"}
              <Arrow />
            </button>
            <p role="status" className={`text-sm ${status ? "mt-4" : ""} ${status?.ok ? "text-deep" : "text-red-700"}`}>
              {status?.text}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default ContactForm;
