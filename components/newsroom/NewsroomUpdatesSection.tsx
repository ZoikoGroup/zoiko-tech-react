"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

export default function NewsroomUpdatesSection() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !agreed) return;
    setSubmitted(true);
  };

  return (
    <section
      id="updates"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-center gap-[24px] rounded-[8px] bg-[#012226] px-6 py-[30px] sm:px-[34px] lg:grid-cols-[minmax(0,1fr)_86px]">
          <div className="flex flex-col">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              News updates
            </p>
            <h2 className="mt-[2px] font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[29.12px] tracking-[-0.025em] text-white sm:text-[26px]">
              Get announcements by email
            </h2>
            <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[26.4px] text-[#C4D9D7] sm:text-[16px]">
              Optional. We’ll only email you with your consent, and every
              message will include an unsubscribe link.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-[14px] flex flex-wrap items-center gap-[10px]"
            >
              <input
                type="email"
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-[50px] w-full rounded-[6px] bg-white px-[14px] font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] placeholder:text-[#757575] outline-none sm:w-[260px]"
              />

              <button
                type="submit"
                className="inline-flex h-[50px] cursor-pointer items-center justify-center rounded-[10px] bg-[#2FE0C8] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5cebd6]"
              >
                Sign up
              </button>

              <label className="flex cursor-pointer items-center gap-[8px] pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#C4D9D7] xl:pt-0">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-[18px] w-[18px] shrink-0 rounded-[2px] border border-[#767676] accent-[#2FE0C8]"
                />
                <span>
                  I agree to receive Zoiko Tech news updates and can unsubscribe
                  at any time.
                </span>
              </label>
            </form>

            {submitted && (
              <p className="mt-[8px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#2FE0C8]">
                Thank you. Email subscriptions will be activated once newsroom
                updates launch.
              </p>
            )}
          </div>

          <div className="hidden h-[86px] w-[86px] items-center justify-center rounded-full bg-[#2FE0C8]/[0.12] lg:flex">
            <Image
              src="/newsroom/icon-updates-mail.svg"
              alt=""
              width={40}
              height={40}
              className="h-[40px] w-[40px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
