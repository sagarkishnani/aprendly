import { tinaField } from "tinacms/dist/react";
import Eyebrow from "../ui/Eyebrow";
import { mediaUrl } from "../../utils/mediaUrl";
import { HomeIcon } from "./icons";
import { useHomeSection, type HomeQueryProps } from "./types";

function Perk({ perk, index }: { perk: any; index: number }) {
  return (
    <li
      data-reveal="up"
      suppressHydrationWarning
      data-delay={index * 90}
      className="flex items-start gap-3.5 rounded-2xl bg-white p-5 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
      data-tina-field={tinaField(perk)}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-brand-primary text-white">
        <HomeIcon name={perk.icon} size={20} />
      </span>
      <div>
        <h3 className="mb-0.5 text-body-md font-semibold">{perk.title}</h3>
        <p className="text-body-sm leading-[1.5] text-content-muted">{perk.text}</p>
      </div>
    </li>
  );
}

export default function TeamReact(props: HomeQueryProps) {
  const team = useHomeSection(props, "team");
  if (!team) return <div hidden />;
  const perks = (team.perks || []).filter(Boolean);

  return (
    <section id="equipo" className="mb-16 scroll-mt-[84px] rounded-[32px] bg-brand-primary-lightest py-16 md:mb-[88px] md:rounded-[56px] md:py-[88px]">
      <div className="container-xl grid items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <div>
          {team.eyebrow && (
            <Eyebrow variant="pink" tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(team, "eyebrow")}>
              {team.eyebrow}
            </Eyebrow>
          )}
          <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(team, "title")}>
            {team.title}
          </h2>
          <p data-reveal="up" suppressHydrationWarning data-delay="140" className="mb-8 mt-5 max-w-[540px] text-[17px] leading-[1.65] text-content-muted" data-tina-field={tinaField(team, "description")}>
            {team.description}
          </p>
          {perks.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {perks.map((perk: any, index: number) => (
                <Perk key={index} perk={perk} index={index} />
              ))}
            </ul>
          )}
        </div>
        {team.image && (
          <div className="relative h-[360px] sm:h-[480px] lg:h-[600px]">
            <div data-reveal="scale" suppressHydrationWarning className="absolute inset-0 overflow-hidden rounded-[32px] bg-brand-primary-lightest md:rounded-[40px] lg:left-10">
              <div data-zoomin="" suppressHydrationWarning className="h-full w-full">
                <img
                  src={mediaUrl(team.image)}
                  alt={team.imageAlt || ""}
                  loading="lazy"
                  className="block h-full w-full object-cover object-[50%_35%]"
                  data-tina-field={tinaField(team, "image")}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
