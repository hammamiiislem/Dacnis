// components/ContactForm.tsx
"use client";
import { useState } from "react";
import { formFields } from "@/data/formFields";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (id: string, value: string) =>
    setFormData((prev) => ({ ...prev, [id]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erreur inconnue");

      setStatus("success");
      setFormData({});
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Erreur serveur.");
    }
  };

  if (status === "success") {
    return (
      <div className="banner-success">
        <div className="banner-success__icon">✓</div>
        <p className="banner-success__text">
          Inscription confirmée ! Un email de confirmation vous a été envoyé.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {formFields.map((field) => {
        if (field.type === "select") {
          return (
            <select
              key={field.id}
              id={field.id}
              required={field.required}
              value={formData[field.id] ?? ""}
              onChange={(e) => handleChange(field.id, e.target.value)}
              className="contact-form__input"
              disabled={status === "loading"}
            >
              <option value="" disabled>{field.placeholder}</option>
              {field.options?.map((option) => {
                const isObj = typeof option !== "string";
                const label = isObj ? option.label : option;
                const val = isObj ? option.value : option;
                const flag = isObj ? option.flag : "";

                return (
                  <option key={val} value={val}>
                    {flag} {label}
                  </option>
                );
              })}
            </select>
          );
        }

        if (field.type === "phone") {
          return (
            <div key={field.id} className="phone-input-wrapper">
              <PhoneInput
                placeholder={field.placeholder}
                value={formData[field.id]}
                onChange={(val) => handleChange(field.id, val || "")}
                defaultCountry="TN"
                international
                withCountryCallingCode
                className="contact-form__input phone-input-override"
                disabled={status === "loading"}
              />
            </div>
          );
        }

        return (
          <input
            key={field.id}
            id={field.id}
            type={field.type}
            placeholder={field.placeholder}
            required={field.required}
            value={formData[field.id] ?? ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
            className="contact-form__input"
            disabled={status === "loading"}
          />
        );
      })}

      {status === "error" && (
        <p className="contact-form__error">⚠️ {errorMsg}</p>
      )}

      <button
        type="submit"
        className="contact-form__submit"
        disabled={status === "loading"}
        style={{ opacity: status === "loading" ? 0.7 : 1 }}
      >
        {status === "loading" ? "Envoi en cours..." : "Accéder à STRAKON →"}
      </button>
    </form>
  );
}