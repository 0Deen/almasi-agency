import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

const moments = [
  {
    src: "/images/almasi/agency-representative.png",
    alt: "ALMASI team representative at the recruitment office",
    title: "A warm welcome",
    detail: "Our people, ready to help you take the next step.",
    className: "md:col-span-7 md:row-span-2",
    imageClass: "h-[340px] sm:h-[430px] md:h-[560px]",
  },
  {
    src: "/images/almasi/office-entrance.png",
    alt: "ALMASI Man Power Limited office entrance and recruitment signage",
    title: "Our office",
    detail: "A place to ask questions and plan with confidence.",
    className: "md:col-span-5",
    imageClass: "h-[240px] sm:h-[300px]",
  },
  {
    src: "/images/almasi/branded-hoodie-grey.png",
    alt: "Team member wearing ALMASI branded hoodie",
    title: "One team",
    detail: "The ALMASI identity, worn with pride.",
    className: "md:col-span-5",
    imageClass: "h-[240px] sm:h-[300px]",
  },
  {
    src: "/images/almasi/recruitment-office.png",
    alt: "ALMASI overseas recruitment office interior",
    title: "Made for your journey",
    detail: "Personal support from the first conversation.",
    className: "md:col-span-5",
    imageClass: "h-[260px] sm:h-[320px]",
  },
  {
    src: "/images/almasi/branded-hoodie-black.png",
    alt: "ALMASI team member in a black branded hoodie",
    title: "The ALMASI look",
    detail: "A consistent identity across our team.",
    className: "md:col-span-4",
    imageClass: "h-[260px] sm:h-[320px]",
  },
  {
    src: "/images/almasi/branded-hoodie-red.png",
    alt: "ALMASI team member wearing a red branded hoodie",
    title: "People first",
    detail: "Friendly faces and a people-focused approach.",
    className: "md:col-span-3",
    imageClass: "h-[260px] sm:h-[320px]",
  },
  {
    src: "/images/almasi/team-portrait.png",
    alt: "ALMASI team portrait in branded clothing",
    title: "Here to help",
    detail: "Talk to our team about your next move.",
    className: "md:col-span-5",
    imageClass: "h-[260px] sm:h-[320px]",
  },
];

export function AlmasiGallery() {
  return (
    <section id="almasi-gallery" className="relative overflow-hidden bg-[#080b12] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sky-500/10 blur-[110px]" />
      <div className="container-x relative z-10 max-w-[1320px]">
        <div className="mb-10 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-300">
              <Images className="h-3.5 w-3.5" /> Inside ALMASI
            </div>
            <h2 className="!text-white text-4xl font-medium tracking-[-0.055em] sm:text-6xl">
              People. Purpose. <span className="text-white/45">Possibility.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              A closer look at our team, our space and the ALMASI identity. Every journey starts with a conversation.
            </p>
          </div>
          <Link href="/contact" className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white transition hover:border-orange-300/50 hover:bg-orange-400 hover:text-[#111827]">
            Meet the team <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {moments.map((item, index) => (
            <article key={item.src} className={`group relative isolate overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] ${item.className}`}>
              <div className={`relative overflow-hidden ${item.imageClass}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/90 via-[#05070c]/5 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-orange-300">ALMASI / {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 !text-white text-2xl font-medium tracking-[-0.035em]">{item.title}</h3>
                  <p className="mt-1 max-w-sm text-xs leading-6 text-white/65 sm:text-sm">{item.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-5 rounded-[26px] border border-white/10 bg-white/[0.045] p-6 sm:flex-row sm:px-9">
          <div className="flex items-center gap-5">
            <div className="grid h-16 w-24 shrink-0 place-items-center rounded-2xl bg-white p-2 sm:h-20 sm:w-32">
              <Image src="/logo.png" alt="ALMASI Man Power Limited logo" width={240} height={124} className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-sky-300">Our identity</p>
              <p className="mt-1 text-lg font-semibold text-white sm:text-xl">ALMASI Man Power Limited</p>
              <p className="mt-1 text-xs text-white/45">Riches beyond expectation.</p>
            </div>
          </div>
          <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-300 transition hover:text-white">Discover ALMASI <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
