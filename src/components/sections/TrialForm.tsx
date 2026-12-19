"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icon";

type Errors = { name?: string; phone?: string };

/** Free-trial form: validates, then opens WhatsApp with every field pre-filled. */
export function TrialForm() {
  const f = site.trialForm;
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(f.goals[0]);
  const [time, setTime] = useState(f.times[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const next: Errors = {};
    if (name.trim().length < 2) next.name = f.errorName;
    if (!/^[6-9]\d{9}$/.test(digits)) next.phone = f.errorPhone;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${uid}-${next.name ? "name" : "phone"}`)?.focus();
      return;
    }
    const msg = [
      f.whatsappHeader,
      "",
      `${f.nameLabel}: ${name.trim()}`,
      `${f.phoneLabel}: ${digits}`,
      `${f.goalLabel}: ${goal}`,
      `${f.timeLabel}: ${time}`,
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label={site.finalCta.title}>
      <div>
        <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-semibold text-zinc-200">
          {f.nameLabel}
        </label>
        <input
          id={`${uid}-name`}
          className="field"
          autoComplete="name"
          placeholder={f.namePlaceholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
        />
        {errors.name && <p id={`${uid}-name-err`} className="mt-1.5 text-sm text-accent">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-semibold text-zinc-200">
          {f.phoneLabel}
        </label>
        <div className="flex">
          <span className="grid place-items-center rounded-l-[0.85rem] border border-r-0 border-white/14 bg-white/5 px-3 text-sm font-semibold text-zinc-300">
            +91
          </span>
          <input
            id={`${uid}-phone`}
            className="field !rounded-l-none"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            placeholder={f.phonePlaceholder}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
          />
        </div>
        {errors.phone && <p id={`${uid}-phone-err`} className="mt-1.5 text-sm text-accent">{errors.phone}</p>}
      </div>

      <div className="grid gap-4">
        <div>
          <label htmlFor={`${uid}-goal`} className="mb-1.5 block text-sm font-semibold text-zinc-200">
            {f.goalLabel}
          </label>
          <select id={`${uid}-goal`} className="field" value={goal} onChange={(e) => setGoal(e.target.value)}>
            {f.goals.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-time`} className="mb-1.5 block text-sm font-semibold text-zinc-200">
            {f.timeLabel}
          </label>
          <select id={`${uid}-time`} className="field" value={time} onChange={(e) => setTime(e.target.value)}>
            {f.times.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-2 w-full whitespace-normal text-center">
        <WhatsAppIcon size={20} />
        {f.submit}
      </button>

      <AnimatePresence>
        {sent && (
          <m.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 rounded-xl border border-brand/40 bg-brand/10 p-3 text-sm text-white"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {site.ui.trialSent}
          </m.p>
        )}
      </AnimatePresence>

      <p className="flex items-center gap-2 text-xs text-zinc-400">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        {f.privacy}
      </p>
    </form>
  );
}
