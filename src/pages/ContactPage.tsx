import { useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "../Components/page/PageHero";
import Eyebrow from "../Components/page/Eyebrow";
import BorderedCell, { BorderedGrid } from "../Components/page/BorderedCell";
import { container, serif } from "../Components/page/styles";

const CONTACT_EMAIL = "info@chapelhilldenham.com";

const offices = [
  {
    city: "Lagos",
    lines: ["10 Bankole Oki Street,", "Ikoyi, Lagos, Nigeria."],
    tel: { label: "0700 CHAPEL HILL (0700 242 735 4455)", href: "tel:07002427354455" },
  },
  {
    city: "Abuja",
    lines: ["Mabon Place, 46 Gana Street,", "Maitama, Abuja, Nigeria."],
  },
  {
    city: "Ghana",
    lines: ["27A Mankralo Street,", "East Cantonments,", "Accra, Ghana."],
    tel: { label: "+233 30 2 766 865", href: "tel:+233302766865" },
  },
];

type FieldName =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "subject"
  | "enquiry";

type Values = Record<FieldName, string>;

const fields: {
  name: FieldName;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  wide?: boolean;
}[] = [
  { name: "firstName", label: "First Name", autoComplete: "given-name", required: true },
  { name: "lastName", label: "Last Name", autoComplete: "family-name", required: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
  { name: "subject", label: "Subject", required: true, wide: true },
];

const emptyValues: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  enquiry: "",
};

function validate(values: Values) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+\d\s()-]{7,}$/.test(values.phone))
    errors.phone = "Please enter a valid phone number.";
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (!values.enquiry.trim()) errors.enquiry = "Please tell us about your enquiry.";
  return errors;
}

function buildMailto(values: Values) {
  const body = [
    values.enquiry.trim(),
    "",
    "—",
    `Name: ${values.firstName.trim()} ${values.lastName.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    values.subject.trim(),
  )}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  "w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-[#0d1d26] outline-none transition-colors placeholder:text-[#17252b]/30 focus:border-[#bb7332]";

function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (name: FieldName, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    window.location.href = buildMailto(values);
    setSent(true);
  };

  const errorFor = (name: FieldName) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-2 text-xs text-[#b0412e]">
        {errors[name]}
      </p>
    );

  const borderFor = (name: FieldName) =>
    errors[name] ? "border-[#b0412e]" : "border-[#17252b]/25";

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex min-h-[420px] flex-col items-start justify-center"
          role="status"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-tl-xl rounded-br-xl bg-[#bb7332] text-white">
            <Check size={20} />
          </span>
          <h3
            style={serif}
            className="mt-8 text-3xl font-normal tracking-[-0.045em] text-[#0d1d26] md:text-4xl"
          >
            Your email is ready to send.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#59636a]">
            We've opened your email app with your enquiry addressed to{" "}
            {CONTACT_EMAIL}. Press send there to reach our team. If nothing
            opened, you can email us directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href={buildMailto(values)}
              className="border-b border-[#17252b]/30 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17252b] transition-colors hover:border-[#0d1d26]"
            >
              Open email again
            </a>
            <button
              type="button"
              onClick={() => {
                setValues(emptyValues);
                setSent(false);
              }}
              className="border-b border-[#17252b]/30 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17252b] transition-colors hover:border-[#0d1d26]"
            >
              Start a new enquiry
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -8 }}
          className="grid gap-x-10 gap-y-9 sm:grid-cols-2"
        >
          {fields.map((field) => (
            <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
              <label
                htmlFor={`contact-${field.name}`}
                className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17252b]/60"
              >
                {field.label}
                {field.required && <span className="text-[#bb7332]"> *</span>}
              </label>
              <input
                id={`contact-${field.name}`}
                name={field.name}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                value={values[field.name]}
                onChange={(e) => update(field.name, e.target.value)}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={
                  errors[field.name] ? `contact-${field.name}-error` : undefined
                }
                className={`${inputClass} ${borderFor(field.name)}`}
              />
              {errorFor(field.name)}
            </div>
          ))}

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-enquiry"
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17252b]/60"
            >
              Enquiry<span className="text-[#bb7332]"> *</span>
            </label>
            <textarea
              id="contact-enquiry"
              name="enquiry"
              rows={5}
              value={values.enquiry}
              onChange={(e) => update("enquiry", e.target.value)}
              aria-invalid={Boolean(errors.enquiry)}
              aria-describedby={errors.enquiry ? "contact-enquiry-error" : undefined}
              className={`${inputClass} ${borderFor("enquiry")} resize-none`}
            />
            {errorFor("enquiry")}
          </div>

          <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#17252b]/50">
              <span className="text-[#bb7332]">*</span> Required fields
            </p>
            <button
              type="submit"
              className="group inline-flex w-fit items-center gap-5 rounded-tl-xl rounded-br-xl rounded-tr-none rounded-bl-none bg-[#bb7332] px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#17252b]"
            >
              Send
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title="Contact Us"
      />

      {/* Offices */}
      <section id="our-offices" className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto mb-12 max-w-7xl md:mb-16">
            <Eyebrow label="Contact Us" />
            <h2
              style={serif}
              className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
            >
              Our Offices
            </h2>
          </div>

          <BorderedGrid className="md:grid-cols-3">
            {offices.map((office, index) => (
              <BorderedCell
                key={office.city}
                index={index}
                className="min-h-[320px]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bb7332]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3
                  style={serif}
                  className="mt-5 text-4xl font-normal tracking-[-0.055em] md:text-5xl"
                >
                  {office.city}
                </h3>
                <address className="mt-6 text-sm not-italic leading-7 text-[#17252b]/70">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                {office.tel && (
                  <a
                    href={office.tel.href}
                    className="mt-4 w-fit text-sm text-[#0d1d26] underline decoration-[#17252b]/25 underline-offset-4 transition-colors hover:decoration-[#bb7332]"
                  >
                    Tel: {office.tel.label}
                  </a>
                )}
              </BorderedCell>
            ))}
          </BorderedGrid>
        </div>
      </section>

      {/* Contact form */}
      <section
        id="contact-form"
        className="overflow-hidden bg-[#e9e6de] text-[#17252b]"
      >
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <div className="relative overflow-hidden px-6 py-20 md:px-12 md:py-28 lg:col-span-5 lg:px-20">
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-[#17252b]/10" />
            <div className="pointer-events-none absolute -bottom-10 -left-6 h-56 w-56 rounded-full border border-[#17252b]/10" />
            <div className="relative">
              <Eyebrow label="Contact Us" />
              <h2
                style={serif}
                className="mt-8 max-w-md text-[clamp(2.25rem,4vw,4rem)] leading-[1.02] tracking-[-0.065em]"
              >
                Contact Form
              </h2>
            </div>
          </div>

          <div className="bg-white/60 px-6 py-16 md:px-12 md:py-24 lg:col-span-7 lg:px-16 xl:px-20">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
