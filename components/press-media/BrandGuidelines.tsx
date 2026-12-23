import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const rules = [
  {
    title: "Please do",
    mark: "✓",
    color: "text-[#2EE0C8]",
    items: [
      "Use approved logo files only",
      "Keep clear space around the logo",
      "Use the name “Zoiko Tech” as written",
    ],
  },
  {
    title: "Please don’t",
    mark: "✕",
    color: "text-[#E8734F]",
    items: [
      "Stretch, recolor or redraw the logo",
      "Imply endorsement or partnership",
      "Combine the logo with other marks",
    ],
  },
];

const logos = [
  {
    label: "On light",
    card: "bg-white",
    text: "text-[#0C2529]",
    z: "#0C2529",
    c: "#1F6D73",
    bar: true,
    wide: false,
  },
  {
    label: "On dark",
    card: "border border-white/10 bg-[#03282B]",
    text: "text-[#2EE0C8]",
    z: "#fff",
    c: "#2EE0C8",
    bar: true,
    wide: false,
  },
  {
    label: "Don’t distort or recolor",
    card: "border border-[#E8734F]",
    text: "text-[#E8734F]",
    z: "#E8734F",
    c: "#B7A6F5",
    bar: false,
    wide: true,
  },
];

/* Approximation of the mark: replace with the approved logo files. */
function Logo({
  z,
  c,
  bar,
  wide,
}: {
  z: string;
  c: string;
  bar: boolean;
  wide: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-11 -skew-x-12 ${wide ? "w-40" : "w-24"}`}
    >
      <path d="M4 3h44v8L19 34h29v8H2v-8l29-23H4z" fill={z} />
      <path
        d={`M96 3H64L52 14v17l12 11h32v-8H68l-7-6V17l7-6h28z${bar ? "M66 19h26v7H66z" : ""}`}
        fill={c}
      />
    </svg>
  );
}

export default function BrandGuidelines() {
  return (
    <section
      id="brand"
      className={`${jakarta.className} relative isolate overflow-hidden bg-[#02181B] px-6 py-16 text-white sm:px-10`}
    >
      <Image
        src="/soln/bg.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />

      <div className="mx-auto max-w-[1212px]">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
          Brand guidelines
        </p>

        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">
            Using the Zoiko Tech brand
          </h2>
          <p className="max-w-[590px] text-base leading-7 text-white/70">
            Clear permissions and prohibited alterations. For licensing
            questions, use the media request form.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {rules.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/5 px-7 py-6"
            >
              <h3 className="flex items-center gap-3 text-lg font-bold">
                <span aria-hidden="true" className={group.color}>
                  {group.mark}
                </span>
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className={group.color}>
                      {group.mark}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {logos.map((logo) => (
            <li
              key={logo.label}
              className={`relative flex h-28 items-center justify-center rounded-2xl ${logo.card}`}
            >
              <Logo z={logo.z} c={logo.c} bar={logo.bar} wide={logo.wide} />
              <span
                className={`absolute bottom-2.5 left-3 text-[10px] font-bold uppercase tracking-wider ${logo.text}`}
              >
                {logo.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
