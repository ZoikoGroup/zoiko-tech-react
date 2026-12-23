"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const BULLETS = [
  "For journalists and media creators",
  "No response time is promised",
  "Customer support requests go to Contact Support",
];

export default function InterviewRequestSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [outlet, setOutlet] = useState("");
  const [purpose, setPurpose] = useState("");
  const [deadline, setDeadline] = useState("");
  const [channel, setChannel] = useState("Email");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <section
      id="interview-request"
      className="scroll-mt-40 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] lg:grid-cols-[minmax(0,550fr)_minmax(0,825fr)]">
          {/* Left Dark Info Column */}
          <div className="relative overflow-hidden bg-[#012226] p-8 sm:p-9">
            <img
              src="/press-and-media/strip-media.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.22]"
            />

            <div className="relative z-10">
              <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                Media request
              </p>

              <h2 className="mt-2 font-plus-jakarta text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[32px]">
                Request an interview
              </h2>

              <p
                className="mt-2.5 font-poppins text-[15px] leading-[24px] text-[#C4D9D7]"
                style={{ color: "#C4D9D7" }}
              >
                Share the essentials and we&rsquo;ll route your request.
              </p>

              <ul className="mt-6 space-y-2.5">
                {BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <img
                      src="/press-and-media/icon-interview-bullet.svg"
                      alt=""
                      width={17}
                      height={17}
                      className="mt-0.5 shrink-0"
                    />
                    <span
                      className="font-poppins text-[14px] leading-[23.1px] text-[#C4D9D7]"
                      style={{ color: "#C4D9D7" }}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-7 sm:p-[34px]">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center rounded-[18px] border border-[#D5E8E6] bg-[#EEFAF8] p-6">
                <p className="font-plus-jakarta text-[20px] font-bold text-[#012226]">
                  Media request prepared
                </p>
                <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
                  Thank you, <span className="font-semibold text-[#012226]">{name}</span>.
                  Your {purpose ? purpose.toLowerCase() : "media"} inquiry for{" "}
                  <span className="font-semibold text-[#012226]">
                    {outlet || "your outlet"}
                  </span>{" "}
                  has been logged for review via {channel}. No response time is
                  promised.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setOutlet("");
                    setPurpose("");
                    setDeadline("");
                    setChannel("Email");
                    setMessage("");
                    setConsent(false);
                  }}
                  className="mt-5 inline-flex h-[44px] items-center rounded-[10px] bg-[#1E6E73] px-5 font-poppins text-[14px] font-semibold text-white transition-colors hover:bg-[#16575b]"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="media-name"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Name
                    </label>
                    <input
                      id="media-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="media-email"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Reply email
                    </label>
                    <input
                      id="media-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="media-outlet"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Publication or outlet
                    </label>
                    <input
                      id="media-outlet"
                      type="text"
                      value={outlet}
                      onChange={(e) => setOutlet(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="media-purpose"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Purpose
                    </label>
                    <div className="relative">
                      <select
                        id="media-purpose"
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        className="h-[46px] w-full appearance-none rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 pr-9 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                      >
                        <option value="">Select&hellip;</option>
                        <option value="Interview">Interview</option>
                        <option value="Fact check">Fact check</option>
                        <option value="Press kit assets">
                          Press kit assets
                        </option>
                        <option value="Speaking inquiry">
                          Speaking inquiry
                        </option>
                        <option value="General media inquiry">
                          General media inquiry
                        </option>
                      </select>
                      <img
                        src="/press-and-media/icon-chevron-down.svg"
                        alt=""
                        width={10}
                        height={6}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="media-deadline"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Deadline{" "}
                      <span className="text-[12.5px] font-normal text-[#51666A]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="media-deadline"
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="h-[46px] w-full rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="media-channel"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Preferred reply channel{" "}
                      <span className="text-[12.5px] font-normal text-[#51666A]">
                        (optional)
                      </span>
                    </label>
                    <div className="relative">
                      <select
                        id="media-channel"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        className="h-[46px] w-full appearance-none rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 pr-9 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                      >
                        <option value="Email">Email</option>
                        <option value="Phone">Phone</option>
                      </select>
                      <img
                        src="/press-and-media/icon-chevron-down.svg"
                        alt=""
                        width={10}
                        height={6}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="media-request"
                      className="mb-1.5 block font-poppins text-[13.5px] font-semibold text-[#0B1F22]"
                    >
                      Your request
                    </label>
                    <textarea
                      id="media-request"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="h-[110px] w-full resize-none rounded-[10px] border border-[#C9DEDB] bg-white p-3.5 font-poppins text-[14px] text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                    />
                  </div>
                </div>

                <label className="mt-4 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                  />
                  <span className="font-poppins text-[14px] leading-[23.1px] text-[#0B1F22]">
                    I&rsquo;ve read the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
                    >
                      privacy notice
                    </Link>{" "}
                    and consent to my details being used to respond to this
                    request.
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-4 inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] bg-[#1E6E73] px-6 font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#16575b]"
                >
                  <span>Send request</span>
                  <img
                    src="/press-and-media/icon-send-white.svg"
                    alt=""
                    width={17}
                    height={17}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
