import { tinaField } from "tinacms/dist/react";
import Eyebrow from "../ui/Eyebrow";
import FeatureCard from "./FeatureCard";
import { useHomeSection, type HomeQueryProps } from "./types";

export default function FormatsReact(props: HomeQueryProps) {
  const formats = useHomeSection(props, "formats");
  const items = (formats?.items || []).filter(Boolean);
  if (!formats || items.length === 0) return <div hidden />;

  return (
    <section className="pb-16 md:pb-[88px]">
      <div className="container-xl">
        <div className="mb-10 md:mb-12">
          {formats.eyebrow && (
            <Eyebrow tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(formats, "eyebrow")}>
              {formats.eyebrow}
            </Eyebrow>
          )}
          <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(formats, "title")}>
            {formats.title}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item: any, index: number) => (
            <FeatureCard key={index} item={item} index={index} className="md:min-h-[340px]">
              {item.idealFor && (
                <span className="text-[15px] italic leading-[1.6] text-content-muted transition-colors duration-700 group-hover:text-white group-focus-visible:text-white" data-tina-field={tinaField(item, "idealFor")}>
                  {item.idealFor}
                </span>
              )}
            </FeatureCard>
          ))}
        </div>
      </div>
    </section>
  );
}
