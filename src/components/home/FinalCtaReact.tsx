import FinalCtaBanner from "../ui/FinalCtaBanner";
import { useHomeSection, type HomeQueryProps } from "./types";

export default function FinalCtaReact(props: HomeQueryProps) {
  const cta = useHomeSection(props, "finalCta");
  if (!cta) return <div hidden />;
  return <FinalCtaBanner cta={cta} />;
}
