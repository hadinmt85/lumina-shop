"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  }

  if (done) {
    return (
      <div className="flex items-center gap-2 rounded-2xl bg-surface px-4 py-3 text-sm text-ink">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <Icon name="check" size={16} />
        </span>
        عضویت شما در خبرنامه ثبت شد. ممنون!
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md items-center gap-2 rounded-full border border-line bg-surface p-1 shadow-sm">
      <Icon name="mail" size={18} className="ms-3 shrink-0 text-subtle" />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ایمیل خود را وارد کنید"
        className="h-9 min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-subtle sm:text-sm"
        dir="ltr"
      />
      <button type="submit" className="btn-primary h-9 shrink-0 px-4 text-xs">
        عضویت
      </button>
    </form>
  );
}
