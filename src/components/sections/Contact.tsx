"use client";

import { useState, FormEvent } from "react";
import { siteContent } from "../../../data/content";

const { contact } = siteContent;

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Jméno je povinné.";
  }

  if (!values.email.trim()) {
    errors.email = "E-mail je povinný.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Zadejte platný e-mail.";
  }

  if (!values.message.trim()) {
    errors.message = "Zpráva je povinná.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Zpráva musí mít alespoň 10 znaků.";
  }

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const newErrors = validate(values);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">
              {contact.eyebrow}
            </p>
            <h2 className="section-heading">{contact.headline}</h2>
            <p className="section-subheading mb-8">{contact.subheadline}</p>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              {contact.email}
            </a>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="card flex flex-col items-center justify-center text-center py-16">
                <div className="text-4xl mb-4">✅</div>
                <p className="text-xl font-semibold text-white">
                  {contact.successMessage}
                </p>
                <p className="text-slate-400 mt-2 text-sm">
                  Odpovím do 24 hodin.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="form-label"
                  >
                    {contact.fields.name.label}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={contact.fields.name.placeholder}
                    value={values.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? "border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.name && (
                    <p className="form-error">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="form-label"
                  >
                    {contact.fields.email.label}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={contact.fields.email.placeholder}
                    value={values.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? "border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className="form-error">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="form-label"
                  >
                    {contact.fields.message.label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={contact.fields.message.placeholder}
                    value={values.message}
                    onChange={handleChange}
                    className={`form-input resize-none ${errors.message ? "border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.message && (
                    <p className="form-error">{errors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary self-start">
                  {contact.submitLabel}
                  <svg
                    className="ml-2 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
