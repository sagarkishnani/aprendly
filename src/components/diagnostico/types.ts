import { useTina } from "tinacms/dist/react";

export interface DiagnosticoQueryProps {
  query: string;
  variables: object;
  data: any;
}

export interface CalTrigger {
  href: string;
  attributes: Record<string, string>;
}

export interface DiagnosticoTestimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export function useDiagnosticoSection<T = any>({ query, variables, data }: DiagnosticoQueryProps, section: string): T | undefined {
  const { data: liveData } = useTina({ query, variables, data });
  return liveData?.diagnosticoPage?.[section] ?? undefined;
}
