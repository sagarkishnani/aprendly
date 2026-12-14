import { tinaField } from "tinacms/dist/react";
import { mediaUrl } from "../../utils/mediaUrl";
import { useDiagnosticoSection, type DiagnosticoQueryProps } from "./types";

const DEFAULT_LOGO_HEIGHT = 40;

export default function LogosReact(props: DiagnosticoQueryProps) {
  const logos = useDiagnosticoSection(props, "logos");
  const items = (logos?.items || []).filter((item: any) => item?.image);
  if (!logos || items.length === 0) return <div hidden />;

  return (
    <section className="pb-16">
      <div className="container-xl text-center">
        <p className="mb-7 text-overline uppercase text-content-subtle" data-tina-field={tinaField(logos, "title")}>
          {logos.title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14">
          {items.map((logo: any, index: number) => (
            <img
              key={index}
              src={mediaUrl(logo.image)}
              alt={logo.alt || ""}
              loading="lazy"
              style={{ height: `${logo.height || DEFAULT_LOGO_HEIGHT}px` }}
              className="block w-auto max-w-[160px] object-contain opacity-60 mix-blend-multiply grayscale transition duration-[600ms] hover:opacity-100 hover:grayscale-0"
              data-tina-field={tinaField(logo, "image")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
