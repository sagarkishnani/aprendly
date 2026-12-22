import { useTina } from "tinacms/dist/react";
import FinalCtaBanner from "../ui/FinalCtaBanner";

interface Props {
  query: string;
  variables: object;
  data: any;
  tinted?: boolean;
}

export default function CoursesCtaReact({ tinted = false, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);
  const cta = data?.cursosPage?.cta;
  if (!cta?.title) return <div hidden />;

  return (
    <div className={tinted ? "bg-surface-tint" : ""}>
      <FinalCtaBanner cta={cta} />
    </div>
  );
}
