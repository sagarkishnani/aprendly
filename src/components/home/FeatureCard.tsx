import type { ReactNode } from "react";
import { tinaField } from "tinacms/dist/react";
import { ArrowIcon } from "../ui/ArrowLink";
import { HomeIcon } from "./icons";

interface Props {
  item: any;
  index: number;
  className?: string;
  children?: ReactNode;
}

export default function FeatureCard({ item, index, className = "", children }: Props) {
  const hasExtra = Boolean(children);
  return (
    <a
      href={item.cta?.url || "#"}
      data-reveal="up"
      suppressHydrationWarning
      data-delay={(index % 4) * 100}
      className={`group flex flex-col rounded-[32px] bg-brand-primary-lightest p-7 text-content transition-[background-color,color,transform] duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-2 hover:bg-brand-primary hover:text-white focus-visible:bg-brand-primary focus-visible:text-white sm:p-9 ${className}`}
      data-tina-field={tinaField(item)}
    >
      <span className="mb-7 flex h-14 w-14 items-center justify-center rounded-[18px] bg-brand-primary text-white transition-colors duration-700 group-hover:bg-white group-hover:text-accent group-focus-visible:bg-white group-focus-visible:text-accent">
        <HomeIcon name={item.icon} />
      </span>
      <span className="mb-2.5 text-caption-md font-semibold tracking-[1.2px] text-accent transition-colors duration-700 group-hover:text-white group-focus-visible:text-white">{item.kicker}</span>
      <span className="mb-3 text-[26px] font-bold leading-[1.12] tracking-[-0.6px] md:text-[28px]">{item.title}</span>
      <span className={`${hasExtra ? "mb-3.5" : "mb-6"} text-[15px] leading-[1.65] text-content-muted transition-colors duration-700 group-hover:text-white group-focus-visible:text-white`}>{item.description}</span>
      {children}
      {item.cta?.label && (
        <span className={`mt-auto flex items-center gap-2.5 text-[15px] font-semibold ${hasExtra ? "pt-6" : "pt-2"}`}>
          {item.cta.label}
          <ArrowIcon className="h-[18px] w-[18px] transition-transform duration-700 ease-out-expo group-hover:translate-x-1.5" />
        </span>
      )}
    </a>
  );
}
