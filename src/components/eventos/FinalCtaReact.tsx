import FinalCtaBanner from "../ui/FinalCtaBanner";
import { usePageData, type PageQueryProps } from "./eventData";

export default function FinalCtaReact(props: PageQueryProps) {
  const cta = usePageData(props, "eventosPage")?.finalCta;
  if (!cta?.title) return <div hidden />;
  return <FinalCtaBanner cta={cta} />;
}
