"use client";

import * as React from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface InquiryField {
  label: string;
  name: string;
  placeholder: string;
  type?: "text" | "tel";
}

export interface ProgramInquiryPageProps {
  accessPanel?: React.ReactNode;
  benefits: string[];
  buttonLabel: string;
  description: string;
  eyebrow: string;
  fields: InquiryField[];
  formTitle: string;
  successMessage: string;
  successTitle: string;
  title: string;
}

export function ProgramInquiryPage({
  accessPanel,
  benefits,
  buttonLabel,
  description,
  eyebrow,
  fields,
  formTitle,
  successMessage,
  successTitle,
  title,
}: ProgramInquiryPageProps) {
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <div className="bg-surface">
      <div className="mx-auto grid min-h-[520px] w-full max-w-[1632px] gap-12 px-5 py-12 md:px-12 md:py-16 lg:grid-cols-[500px_550px] lg:justify-between lg:gap-20 xl:px-16">
        <section className="flex flex-col gap-9">
          <div className="space-y-3">
            <p className="font-label text-sm font-bold uppercase tracking-[0.16em] text-accent-warm">
              {eyebrow}
            </p>
            <h1 className="font-display text-5xl font-medium leading-tight text-primary md:text-[3.375rem]">
              {title}
            </h1>
            <p className="max-w-[500px] text-base leading-[1.6] text-on-surface-variant">
              {description}
            </p>
          </div>

          <ul className="flex flex-col gap-5">
            {benefits.map((benefit) => (
              <li key={benefit} className="text-[15px] font-bold text-accent-stone">
                <span aria-hidden="true">✓ </span>
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        <section className="self-center rounded-[2rem] border border-surface-container bg-white p-7 sm:p-10">
          {accessPanel ? <div className="mb-7">{accessPanel}</div> : null}
          {isSubmitted ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-5 text-center">
              <CheckCircle className="h-12 w-12 text-accent-stone" />
              <div className="space-y-2">
                <h2 className="font-display text-3xl font-bold text-primary">{successTitle}</h2>
                <p className="text-sm leading-6 text-on-surface-variant">{successMessage}</p>
              </div>
              <Button variant="ghost" onClick={() => setIsSubmitted(false)}>
                Volver
              </Button>
            </div>
          ) : (
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <h2 className="font-display text-[1.75rem] font-bold text-primary">{formTitle}</h2>

              {fields.map((field) => (
                <label key={field.name} className="flex flex-col gap-2">
                  <span className="font-label text-[10px] font-bold uppercase text-accent-stone">
                    {field.label}
                  </span>
                  <Input
                    required
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    className="h-11 rounded-lg border-surface-container px-4"
                  />
                </label>
              ))}

              <Button
                type="submit"
                className="h-12 w-full bg-accent-stone font-label text-xs font-bold uppercase tracking-[0.16em]"
              >
                {buttonLabel}
              </Button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
