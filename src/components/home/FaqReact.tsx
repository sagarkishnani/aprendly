import { useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { useHomeSection, type HomeQueryProps } from "./types";

function FaqItem({ item, index, open, onToggle }: { item: any; index: number; open: boolean; onToggle: () => void }) {
  const panelId = `faq-panel-${index}`;
  return (
    <div
      data-reveal="up"
      suppressHydrationWarning
      data-delay={index * 70}
      className={`rounded-2xl border-[1.5px] bg-white transition-colors duration-300 ${open ? "border-brand-primary" : "border-line"}`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-subtitle-md text-content md:px-7"
          data-tina-field={tinaField(item, "question")}
        >
          {item.question}
          <span
            aria-hidden
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition duration-[400ms] ease-out-expo ${
              open ? "rotate-45 bg-brand-primary text-white" : "bg-brand-primary-lightest text-accent"
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden" inert={!open}>
          <p
            className={`max-w-[760px] px-6 pb-[26px] text-[15px] leading-[1.7] text-content-muted transition-opacity duration-500 md:px-7 ${open ? "opacity-100" : "opacity-0"}`}
            data-tina-field={tinaField(item, "answer")}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqReact(props: HomeQueryProps) {
  const faq = useHomeSection(props, "faq");
  const [openIndex, setOpenIndex] = useState(0);
  const items = (faq?.items || []).filter(Boolean);
  if (!faq || items.length === 0) return <div hidden />;

  return (
    <section id="faq" className="scroll-mt-[84px] pb-16 md:pb-[88px]">
      <div className="mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8">
        <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="mb-10 text-center text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(faq, "title")}>
          {faq.title}
        </h2>
        <div className="flex flex-col gap-3">
          {items.map((item: any, index: number) => (
            <FaqItem key={index} item={item} index={index} open={openIndex === index} onToggle={() => setOpenIndex(openIndex === index ? -1 : index)} />
          ))}
        </div>
      </div>
    </section>
  );
}
