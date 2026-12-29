import { appPath } from "@agent-native/core/client/api-path";
import { useEffect, useRef, useState } from "react";

import { STUDIO, whatsappLink } from "@/lib/studio";

export function meta() {
  return [
    { title: "Deshorlar Hems — Custom clothes, cut to your measurements" },
    {
      name: "description",
      content:
        "Independent tailoring studio making native wear, shirts and trousers from your measurements.",
    },
  ];
}

const asset = (file: string) => appPath(`/studio/${file}`);

const NAV = [
  ["Home", "home"],
  ["Services", "services"],
  ["Work", "work"],
  ["Studio", "studio"],
  ["Contact", "contact"],
] as const;

type Photo = { file: string; label: string; position?: string };

const SERVICE_GROUPS: {
  title: string;
  note: string;
  grid: string;
  ratio: string;
  items: Photo[];
}[] = [
  {
    title: "Native wear",
    note: "Cut for weddings and celebrations.",
    grid: "md:grid-cols-5",
    ratio: "md:aspect-[136/185] xl:aspect-[234/255]",
    items: [
      { file: "agbada", label: "Agbada" },
      { file: "aso-oke", label: "aso-oke" },
      { file: "kaftan", label: "KAFTAN", position: "50% 60%" },
      { file: "buba", label: "Buba", position: "50% 0%" },
      { file: "dansiki", label: "Dansiki", position: "50% 65%" },
    ],
  },
  {
    title: "Shirts",
    note: "Collar, sleeve and length taken from your measurements.",
    grid: "md:grid-cols-4",
    ratio: "md:aspect-[175/210] xl:aspect-[297/278]",
    items: [
      { file: "long-sleeves", label: "Long sleeves", position: "50% 30%" },
      { file: "short-sleeves", label: "short sleeves", position: "50% 45%" },
      { file: "aso-oke-shirt", label: "Aso-oke shirt", position: "50% 35%" },
      { file: "vintage-shirt", label: "Vintage shirt", position: "50% 60%" },
    ],
  },
  {
    title: "Trousers",
    note: "Cut to the break you choose.",
    grid: "md:grid-cols-3",
    ratio: "md:aspect-[239/246] xl:aspect-[403/310]",
    items: [
      { file: "corporate-trouser", label: "Corporate trouser" },
      { file: "aso-oke-trouser", label: "aso-oke trouser" },
      { file: "vintage-trouser", label: "Vintage trouser", position: "50% 45%" },
    ],
  },
];

const FABRICS = [
  ["wool", "Italian wool", "Fine, drapes well"],
  ["brocade", "Guinea brocade", "Shiny, made for occasions"],
  ["fabric-aso-oke", "Aso-oke", "Hand-woven, for big occasions"],
];

const PROJECTS = [
  ["white-buba", "Buba", "White buba", "Brown and black embroidery on the placket."],
  ["zigzag-shirt", "Shirt", "Zigzag shirt", "Red, white and black, short sleeves."],
  ["burgundy-two-piece", "Two-piece", "Burgundy two-piece", "Solid burgundy, 3/4 sleeves, plain front."],
  ["burgundy-trousers", "Trousers", "Burgundy trousers", "Side pocket and a buckle at the waist."],
  ["jalabia", "jalabia", "Khaki pleated jalabia", "Stitched front pleats and a tassel."],
];

const STEPS = [
  ["Tell me what you need", "Share the piece you have in mind, how you’ll wear it, and any date you’re working toward."],
  ["Settle the details", "We’ll talk through fabric and fit, take measurements, and agree on a quote and timeline before cutting."],
  ["Fine-tune the fit", "Once the piece is cut and sewn, we’ll check how it sits and moves and adjust where needed."],
];

const FAQS = [
  ["What should I send in my first message?", "Tell me what you’d like made, share your deadline if you have one, and attach any reference photos. If you don’t have measurements yet, I’ll guide you."],
  ["How much will it cost?", "The quote depends on the design, fabric and fitting needs. We’ll confirm it before work begins."],
  ["How long does a commission take?", "Timing depends on the piece and the studio’s availability. If you’re dressing for an event, include the event date in your first message."],
  ["Can I bring my own fabric?", "Send a photo and let me know how much yard you have. We can check if the weight and yardage suit the piece you want."],
] as const;

const ORDER_MESSAGE = "Hello Deshorlar Hems, I'd like to start a custom order.";
const WRAP = "mx-auto w-full max-w-[1440px] px-[22px] md:px-10 xl:px-24";
const EYEBROW =
  "text-[10px] font-semibold uppercase leading-4 tracking-[1.8px] md:text-xs md:leading-[19px]";
const BODY = "text-[15px] leading-6 md:text-[17px] md:leading-[26px]";
const SERIF = "font-['Playfair_Display_Variable',serif] font-normal";
const H_SECTION = `${SERIF} text-[38px] leading-[43px] tracking-[-1.25px] text-[#252921]`;
const NOTE = "text-[11px] leading-[18px] md:text-[13px] md:leading-5";
const CAPTION =
  "mt-2.5 text-right text-[10px] font-semibold leading-4 tracking-[1.2px] md:text-xs md:leading-[19px]";
const FOCUS = "outline-offset-4 focus-visible:outline-2 focus-visible:outline-current";

function Button({
  children,
  message,
  className,
}: {
  children: string;
  message: string;
  className: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`flex min-h-[54px] items-center justify-between gap-3 bg-[#dce898] px-4 font-semibold leading-[22px] text-[#252921] transition-colors hover:bg-[#d2e07f] ${FOCUS} ${className}`}
    >
      {children}
      <img src={asset("arrow.svg")} alt="" className="size-[22px] shrink-0" />
    </a>
  );
}

function Socials() {
  const links = [
    ["Instagram", "instagram", STUDIO.instagramUrl],
    ["TikTok", "tiktok", STUDIO.tiktokUrl],
  ];
  return (
    <div className="flex">
      {links.map(([label, icon, href]) => (
        <a key={icon} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`grid size-11 place-items-center ${FOCUS}`}>
          <img src={asset(`${icon}.svg`)} alt="" className="size-6" />
        </a>
      ))}
    </div>
  );
}

function Faq({ question, answer, id }: { question: string; answer: string; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-[#c7c2b3]">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className={`flex min-h-[52px] w-full items-center justify-between gap-3 py-2 text-left font-['Inter_Variable',sans-serif] text-[15px] font-semibold leading-[23px] xl:min-h-[68px] xl:text-[17px] ${FOCUS}`}
        >
          {question}
          <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full text-lg leading-5 transition-colors ${open ? "bg-[#dce898]" : "bg-[#e9e6d6]"}`}>
            <span className={`transition-transform ${open ? "rotate-45" : ""}`}>+</span>
          </span>
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-4 pr-8 font-['Inter_Variable',sans-serif] text-sm leading-[23px] text-[#53574a]">
        {answer}
      </div>
    </div>
  );
}

export default function HomeRoute() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("home");
  const [inView, setInView] = useState<Record<string, boolean>>({ hero: true });

  useEffect(() => {
    const scroller = pageRef.current?.closest("main");
    if (!scroller) return;
    const update = () => {
      const probe = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.35;
      let current = "home";
      for (const [, id] of NAV) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= probe) current = id;
      }
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      setActive(atBottom ? "contact" : current);
    };
    scroller.addEventListener("scroll", update, { passive: true });
    update();
    return () => scroller.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const scroller = pageRef.current?.closest("main");
    if (!scroller) return;
    const targets = new Map<Element, string>();
    if (heroCtaRef.current) targets.set(heroCtaRef.current, "hero");
    for (const id of ["services", "contact"]) {
      const el = document.getElementById(id);
      if (el) targets.set(el, id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView((prev) => {
          const next = { ...prev };
          for (const entry of entries) {
            const key = targets.get(entry.target);
            if (key) next[key] = entry.isIntersecting;
          }
          return next;
        });
      },
      { root: scroller },
    );
    targets.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showPill = !inView.hero && !inView.services && !inView.contact;

  return (
    <div ref={pageRef} id="home" className="w-full overflow-x-clip bg-white font-['Instrument_Sans_Variable',sans-serif] text-[#53574a] [color-scheme:light]">
      <header className={WRAP}>
        <div className="border-b border-[#c7c2b3] md:flex md:h-[78px] md:items-center md:justify-between xl:h-[86px]">
          <a href="#home" className={`${SERIF} flex h-[86px] items-center text-2xl leading-8 tracking-[-0.7px] text-[#252921] md:h-auto ${FOCUS}`}>
            Deshorlar Hems
          </a>
          <nav aria-label="Main" className="flex h-[38px] items-center justify-between text-[11px] font-semibold leading-5 md:h-8 md:w-[307px] md:text-[13px]">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`hover:text-[#252921] ${active === id ? "text-[#252921] underline underline-offset-4" : ""} ${FOCUS}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="bg-[#f5f1e6]">
        <div className={`${WRAP} grid gap-7 pb-8 pt-[29px] md:grid-cols-[337fr_389fr] md:items-center md:pb-[58px] md:pt-12 xl:grid-cols-[498fr_678fr] xl:gap-[72px] xl:pb-[76px] xl:pt-16`}>
          <div>
            <p className={EYEBROW}>independent tailoring studio</p>
            <h1 className={`${SERIF} mt-4 text-[41px] leading-[47px] tracking-[-2px] text-[#252921] md:mt-3.5 xl:mt-[19px] xl:text-[53px] xl:leading-[58px]`}>
              Custom clothes, cut to your measurements.
            </h1>
            <p className={`${BODY} mt-5 max-w-[420px] md:mt-3.5 xl:mt-[19px]`}>
              Tell me where you'll wear it and how you want it to feel. I'll draft the pattern from your measurements, and we'll settle the fit before I cut.
            </p>
            <div ref={heroCtaRef} className="mt-2.5 md:mt-4 xl:mt-6 xl:max-w-[342px]">
              <Button message={ORDER_MESSAGE} className="px-5 text-base">Start your custom order</Button>
              <p className={`${NOTE} mt-2.5`}>Replies on WhatsApp within a few hours.</p>
            </div>
          </div>
          <figure>
            <img src={asset("hero.jpg")} alt="Blue Jonkoso styled fabric with small shining dots" className="aspect-[346/278] w-full object-cover object-[50%_91%] md:aspect-[389/313] xl:aspect-[678/545]" />
            <figcaption className={`${CAPTION} uppercase`}>Jonkoso styled fabric</figcaption>
          </figure>
        </div>
      </section>

      <section id="services" className={`${WRAP} pb-5 pt-12 md:py-14 xl:py-[88px]`}>
        <div className="md:grid md:grid-cols-[368fr_362fr] md:items-end md:gap-6 xl:grid-cols-[588fr_612fr] xl:items-start xl:gap-12">
          <div>
            <p className={EYEBROW}>services</p>
            <h2 className={`${SERIF} mt-4 max-w-[440px] text-[53px] leading-[58px] tracking-[-2px] text-[#252921] md:mt-3 md:text-[46px] md:leading-[51px] xl:mt-3.5 xl:text-[53px] xl:leading-[58px]`}>
              Tell me what you need made.
            </h2>
          </div>
          <div className="mt-5 md:mt-0">
            <p className={`${BODY} max-w-[395px]`}>Pick what you need and we’ll work out the fit, fabric and details together.</p>
            <div className="mt-5 md:mt-3.5 md:max-w-[346px] xl:mt-4">
              <Button message={ORDER_MESSAGE} className="px-5 text-base">Start your custom order</Button>
              <p className={`${NOTE} mt-2.5`}>Share an idea, a question, or a date you have in mind.</p>
            </div>
          </div>
        </div>

        {SERVICE_GROUPS.map((group) => (
          <div key={group.title} className="pt-4 md:mt-[30px] md:border-t md:border-[#c7c2b3] md:pt-3.5 xl:mt-[34px] xl:pt-4">
            <h3 className="text-[10px] font-semibold leading-4 tracking-[1.8px] md:font-['Playfair_Display_Variable',serif] md:text-[26px] md:font-normal md:leading-[34px] md:tracking-[-0.5px]">{group.title}</h3>
            <p className="text-[10px] font-semibold leading-4 tracking-[1.8px] md:text-[15px] md:font-normal md:leading-6 md:tracking-normal">{group.note}</p>
            <ul className={`-mr-[22px] mt-2.5 flex snap-x gap-[15px] overflow-x-auto pr-[22px] [scrollbar-width:none] md:mr-0 md:mt-3.5 md:grid md:gap-[18px] md:overflow-visible md:pr-0 xl:mt-4 xl:gap-5 ${group.grid}`}>
              {group.items.map((item) => (
                <li key={item.file} className="w-[120px] shrink-0 snap-start md:w-auto">
                  <img loading="lazy" src={asset(`${item.file}.jpg`)} alt={item.label} style={{ objectPosition: item.position }} className={`aspect-square w-full object-cover ${group.ratio}`} />
                  <p className="mt-1.5 text-center text-[10px] font-semibold uppercase leading-4 tracking-[1.8px] md:mt-[9px] md:text-left md:text-xs md:leading-[19px] xl:mt-2.5">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="bg-[#f5f1e6]">
        <div className={`${WRAP} pb-[42px] pt-5 md:py-12 xl:grid xl:grid-cols-[310px_1fr] xl:items-center xl:gap-12 xl:py-[66px]`}>
          <div className="md:grid md:grid-cols-[1fr_330px] md:items-center md:gap-6 xl:block">
            <div>
              <p className={EYEBROW}>fabric notes</p>
              <h2 className={`${H_SECTION} mt-2`}>Cloth sets the tone.</h2>
            </div>
            <p className={`${BODY} mt-2 md:mt-0 xl:mt-2`}>A few textures to start with. Ask what’s available when you message or bring yours.</p>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-2.5 md:mt-[22px] md:gap-4 xl:mt-0 xl:gap-[18px]">
            {FABRICS.map(([file, name, note]) => (
              <li key={file}>
                <img loading="lazy" src={asset(`${file}.jpg`)} alt={name} className="h-[102px] w-full object-cover md:h-[137px] xl:h-[162px]" />
                <h3 className="mt-1.5 text-[10px] font-semibold leading-[15px] text-[#252921] md:text-xs md:leading-[19px]">{name}</h3>
                <p className="mt-1.5 text-[10px] leading-[14px] md:text-xs md:leading-[19px]">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className={`${WRAP} pb-[42px] pt-[37px] md:py-[62px] xl:py-[88px]`}>
        <div className="md:grid md:grid-cols-[368fr_362fr] md:items-start md:gap-6 xl:grid-cols-[588fr_612fr] xl:gap-12">
          <div>
            <p className={EYEBROW}>portfolio</p>
            <h2 className={`${H_SECTION} mt-2 md:text-[44px] md:leading-[50px] md:tracking-[-2px] xl:mt-3.5 xl:text-[53px] xl:leading-[58px]`}>Completed works.</h2>
          </div>
          <p className={`${BODY} mt-2 max-w-[400px] md:mt-0 xl:mt-[39px]`}>Some of the pieces we’ve made at the studio showing how different fabrics and cuts can feel.</p>
        </div>
        <ul className="mt-[21px] grid gap-[21px] md:mt-[33px] md:grid-cols-6 md:gap-x-[18px] md:gap-y-[33px] xl:mt-[42px] xl:gap-x-6 xl:gap-y-[42px]">
          {PROJECTS.map(([file, tag, title, description], i) => (
            <li key={file} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <img loading="lazy" src={asset(`${file}.jpg`)} alt={title} className={`aspect-[346/360] w-full object-cover ${i < 2 ? "md:aspect-[368/418] xl:aspect-[612/580]" : "md:aspect-[239/304] xl:aspect-[400/450]"}`} />
              <p className={`${EYEBROW} mt-3 md:mt-[13px] xl:mt-4`}>{tag}</p>
              <h3 className={`${SERIF} mt-2 text-[27px] leading-[34px] tracking-[-0.65px] text-[#252921]`}>{title}</h3>
              <p className="mt-[5px] text-[15px] leading-6 md:text-base">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="studio" className="bg-[#e9e6d6]">
        <div className={`${WRAP} grid gap-7 py-12 md:grid-cols-[347fr_379fr] md:items-center md:py-[54px] xl:grid-cols-[500fr_684fr] xl:gap-16 xl:py-[76px]`}>
          <div>
            <p className={EYEBROW}>at the studio</p>
            <h2 className={`${H_SECTION} mt-2`}>From the first chat to final fitting.</h2>
            <p className={`${BODY} mt-2`}>I start by asking how you want the piece to feel. Your measurements guide the pattern, and the fittings let us see how the cloth moves on you.</p>
            <ol className="mt-7 md:mt-[22px] xl:mt-7">
              {STEPS.map(([title, description]) => (
                <li key={title} className="border-t border-[#c7c2b3] py-[13px] text-sm leading-[23px] last:pb-0 md:text-base md:leading-6">
                  <h3 className="font-semibold text-[#252921]">{title}</h3>
                  <p className="mt-1">{description}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <img loading="lazy" src={asset("process.jpg")} alt="A tailor shaping cut cloth on the cutting table" className="aspect-[346/278] w-full object-cover object-[50%_60%] md:aspect-[379/390] xl:aspect-[684/485]" />
            <figcaption className={CAPTION}>FROM THE CUTTING TABLE</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#f6f3ea]">
        <div className={`${WRAP} py-14 md:grid md:grid-cols-[322fr_404fr] md:items-start md:gap-7 md:py-[52px] xl:grid-cols-[588fr_612fr] xl:gap-12 xl:py-20`}>
          <div>
            <p className={EYEBROW}>Good to know</p>
            <h2 className={`${H_SECTION} mt-4 max-w-[480px] md:mt-3 xl:mt-3.5 xl:text-[53px] xl:leading-[58px] xl:tracking-[-2px]`}>Answers before you message.</h2>
          </div>
          <div className="mt-4 flex flex-col gap-4 text-[#252921] md:mt-0 md:gap-2.5 xl:gap-0 xl:border-b xl:border-[#c7c2b3]">
            {FAQS.map(([question, answer], i) => (
              <Faq key={question} id={`faq-${i}`} question={question} answer={answer} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#252921] text-[#d4d3bf]">
        <div className={`${WRAP} pb-[37px] pt-[35px] md:grid md:grid-cols-[378fr_346fr] md:items-center md:gap-[30px] md:py-[50px] xl:grid-cols-[1fr_380px] xl:gap-[70px] xl:py-[70px]`}>
          <div>
            <p className={`${EYEBROW} text-[#dce898]`}>start an order</p>
            <h2 className={`${SERIF} mt-2.5 max-w-[280px] text-[39px] leading-[45px] tracking-[-1.4px] text-[#f5f1e6] md:max-w-none`}>Let’s make your piece.</h2>
            <p className="mt-2.5 max-w-[515px] text-sm leading-[23px] md:text-base md:leading-6">Tell me what you’d like made and when you’ll need it. Send your measurement if you have them; a reference photo helps, too.</p>
          </div>
          <div className="mt-[23px] md:mt-0">
            <Button message="Hello Deshorlar Hems, here are my measurements:" className="text-sm md:text-[15px]">Send your measurements on WhatsApp</Button>
            <p className={`${NOTE} mt-2.5`}>Don’t know what to measure? I’ll guide you in chat</p>
          </div>
        </div>
      </section>

      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-[22px]">
        <a
          href={whatsappLink(ORDER_MESSAGE)}
          target="_blank"
          rel="noreferrer"
          data-visible={showPill}
          className={`order-pill pointer-events-auto flex min-h-[48px] items-center gap-3 rounded-full bg-[#dce898] px-6 text-sm font-semibold leading-[22px] text-[#252921] hover:bg-[#d2e07f] ${FOCUS}`}
        >
          Start your custom order
          <img src={asset("arrow.svg")} alt="" className="size-[18px] shrink-0" />
        </a>
      </div>

      <footer className="border-t border-[#3f3f38] bg-[#2a2a25] text-[#f6f3ea]">
        <div className={`${WRAP} pb-8 pt-[41px] md:pb-[18px] md:pt-[35px] xl:pb-[22px] xl:pt-[43px]`}>
          <div className="flex items-center justify-between gap-2 md:justify-start md:gap-[22px]">
            <p className={`${SERIF} text-[32px] leading-8 tracking-[-0.7px]`}>Deshorlar Hems</p>
            <p className="text-[9px] font-semibold uppercase leading-4 tracking-[1.05px] text-[#dce68f] md:text-xs md:leading-[19px]">Made to fit</p>
          </div>
          <p className="mt-4 text-sm leading-[17px] md:mt-2.5 md:text-base md:leading-6">Replies come on WhatsApp within a few hours.</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row-reverse md:items-center md:justify-between md:border-t md:border-[#3f3f38] md:pt-4">
            <Socials />
            <nav aria-label="Footer" className="flex justify-between text-[11px] font-semibold leading-5 md:w-[365px] md:justify-start md:gap-[37px] md:text-[13px]">
              {NAV.map(([label, id]) => (
                <a key={id} href={`#${id}`} className={`hover:text-[#dce898] ${FOCUS}`}>{label}</a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
